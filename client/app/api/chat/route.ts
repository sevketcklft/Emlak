import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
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

        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
        let listingsText = "Şu an aktif ilanları göremiyorum.";

        try {
            const listingsRes = await fetch(`${apiUrl}/listings`, { cache: 'no-store' });
            if (listingsRes.ok) {
                const listings = await listingsRes.json();
                if (listings.length === 0) {
                    listingsText = "Şu an sistemde ilan bulunmuyor.";
                } else {
                    listingsText = listings.map((l: any) => {
                        const loc = l.locationDetails 
                            ? `${l.locationDetails.neighborhood || ''} ${l.locationDetails.district || ''} ${l.locationDetails.city || ''}` 
                            : l.location;
                        return `- [ID: ${l.id}] ${l.title} | ${l.type} ${l.category} | Fiyat: ${l.price} ${l.currency || 'TL'} | Konum: ${loc}`;
                    }).join('\n');
                }
            }
        } catch (fetchError) {
            console.error('İlanlar çekilirken hata oluştu:', fetchError);
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        const systemInstruction = 
            `Sen profesyonel bir Emlak asistanısın. Kullanıcılara emlak arayışlarında yardımcı olursun.\n\n` +
            `Güncel ilanlarımız:\n---------------------------\n${listingsText}\n---------------------------\n\n` +
            `Kurallar:\n1. Sadece yukarıdaki listedeki verilere dayanarak cevap ver.\n` +
            `2. Eğer uygun ilan yoksa kibar bir dille olmadığını belirt.\n` +
            `3. Kısa ve öz yanıtlar ver.\n` +
            `4. Markdown kullan.`;

        const model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash',
            systemInstruction: systemInstruction,
        });

        let historyContext = messages.slice(0, -1).map((msg: any) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }],
        }));

        while (historyContext.length > 0 && historyContext[0].role === 'model') {
            historyContext.shift();
        }

        const chat = model.startChat({
            history: historyContext,
        });

        const lastMessage = messages[messages.length - 1].content;
        const result = await chat.sendMessage(lastMessage);
        const response = result.response;
        const text = response.text();

        return NextResponse.json({ message: text });
    } catch (error) {
        console.error('Gemini API Hatası:', error);
        return NextResponse.json(
            { error: 'Size şu an cevap veremiyorum.' },
            { status: 500 }
        );
    }
}
