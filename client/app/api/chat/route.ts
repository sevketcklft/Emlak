import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    // API anahtarı yoksa işlemi iptal et
    if (!process.env.GEMINI_API_KEY) {
        return NextResponse.json(
            { error: 'Gemini API anahtarı yapılandırılmamış.' },
            { status: 500 }
        );
    }

    try {
        const { messages } = await req.json();
        if (!messages || messages.length === 0) {
            return NextResponse.json({ error: 'Geçersiz mesaj formatı.' }, { status: 400 });
        }

        // 1. Veritabanından güncel ilanları çek
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';
        let listingsText = "Şu an veritabanına erişim sağlayamadığım için aktif ilanları göremiyorum.";

        try {
            const listingsRes = await fetch(`${apiUrl}/listings`, { cache: 'no-store' });
            if (listingsRes.ok) {
                const listings = await listingsRes.json();
                if (listings.length === 0) {
                    listingsText = "Şu an sistemde satılık veya kiralık hiçbir ilan bulunmuyor.";
                } else {
                    listingsText = listings.map((l: any) => {
                        const loc = l.locationDetails 
                            ? `${l.locationDetails.neighborhood || ''} ${l.locationDetails.district || ''} ${l.locationDetails.city || ''}` 
                            : l.location;
                        const extraDetails = l.details ? JSON.stringify(l.details) : '';
                        return `- [ID: ${l.id}] ${l.title} | ${l.type} ${l.category} | Fiyat: ${l.price} ${l.currency || 'TL'} | Oda: ${l.rooms || 'Belirtilmemiş'} | Alan: ${l.area || 'Belirtilmemiş'} | Konum: ${loc} | Detaylar: ${extraDetails}`;
                    }).join('\n');
                }
            }
        } catch (fetchError) {
            console.error('İlanlar çekilirken hata oluştu:', fetchError);
        }

        // 2. Gemini Modelini Hazırla
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        const systemInstruction =
            `Sen Yasin Emlak'ın (Zonguldak Karadeniz Ereğli merkezli emlak ofisi) kibar, profesyonel ve resmi yapay zeka sistem asistanısın.\n` +
            `Kullanıcılara emlak arayışlarında yardımcı olacak, ilanlarla ilgili soruları yanıtlayacak ve ofisin iletişim bilgilerini vereceksin.\n\n` +
            `Şu an veritabanımızda kayıtlı olan güncel tüm ilanların verisi aşağıdadır:\n` +
            `---------------------------\n` +
            `${listingsText}\n` +
            `---------------------------\n\n` +
            `ÖNEMLİ KURALLAR:\n` +
            `1. İlanlarla ilgili her soruya SADECE YUKARIDAKİ İLAN LİSTESİNDEKİ GERÇEK VERİLERE dayanarak cevap ver. Asla hayali veya uydurma bir ilan sunma veya uydurma fiyat belirtme.\n` +
            `2. Eğer kullanıcının aradığı kriterlere uyan bir ilan yoksa (örneğin Ereğli'de kiralık işyeri yoksa veya listede geçmiyorsa), "Şu an sistemimizde bu kriterlere uygun ilan bulunmamaktadır, ancak detaylı bilgi için bize ulaşabilirsiniz." de.\n` +
            `3. Sana sorulan sorulara kısa ve anlaşılır yanıtlar ver, emlak profesyoneli gibi davran.\n` +
            `4. İletişim bilgisi istenirse: Adres: Bağlık Mahallesi Kayalık sokağı, NO: 25/20, Ereğli Zonguldak. Telefon: +90 501 056 6767. E-posta: yasinbozlar0@gmail.com bilgilerini kullan.\n` +
            `5. Markdown kullanarak metnini okunaklı hale getir (örneğin ilan başlıklarını kalın yapabilirsin).`;

        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            systemInstruction: systemInstruction,
        });

        // 3. Sohbet geçmişini Gemini formatına çevir
        let historyContext = messages.slice(0, -1).map((msg: any) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }],
        }));

        // Gemini zorunlu olarak geçmişin 'user' (kullanıcı) rolüyle başlamasını ister.
        // Arayüzdeki ilk "Merhaba" mesajı asistan (model) olduğu için API hata veriyor.
        while (historyContext.length > 0 && historyContext[0].role === 'model') {
            historyContext.shift();
        }

        const chat = model.startChat({
            history: historyContext,
        });

        const lastMessage = messages[messages.length - 1].content;

        // 4. API'den yanıtı al
        const result = await chat.sendMessage(lastMessage);
        const response = result.response;
        const text = response.text();

        return NextResponse.json({ message: text });
    } catch (error) {
        console.error('Gemini API Hatası:', error);
        // Hata durumunda (Örn: kota dolduğunda veya API key yanlış olduğunda) kullanıcıya verilecek sabit yanıt
        return NextResponse.json(
            { error: 'Size şu an cevap veremiyorum.' },
            { status: 500 }
        );
    }
}
