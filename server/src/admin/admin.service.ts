import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService implements OnModuleInit {
    constructor(
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
        private config: ConfigService,
    ) { }

    async onModuleInit() {
        const adminExists = await this.adminRepository.findOne({ where: { username: 'admin' } });
        if (!adminExists) {
            const initialPass = this.config.get<string>('ADMIN_INITIAL_PASS');
            if (!initialPass) {
                // ADMIN_INITIAL_PASS env değişkeni tanımlanmamışsa admin oluşturma
                console.warn('[SECURITY] ADMIN_INITIAL_PASS env değişkeni tanımlanmamış. Admin oluşturulmadı.');
                return;
            }
            const hash = await bcrypt.hash(initialPass, 12); // daha güçlü salt rounds
            const newAdmin = this.adminRepository.create({
                username: 'admin',
                passwordHash: hash,
            });
            await this.adminRepository.save(newAdmin);
            // GÜVENLİK: Şifreyi ASLA log'a basma
            console.log('[INFO] İlk admin kullanıcısı oluşturuldu.');
        }
    }

    async findByUsername(username: string): Promise<Admin | null> {
        return this.adminRepository.findOne({ where: { username } });
    }
}
