import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Admin } from '../entities/admin.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { LoginAdminDto } from '../dto/login-admin.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin) private adminRepo: Repository<Admin>,
    private jwtService: JwtService,
  ) {}

  async register(dto: CreateAdminDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const admin = this.adminRepo.create({ ...dto, password: hashedPassword });
    return this.adminRepo.save(admin);
  }

  async login(dto: LoginAdminDto) {
    const admin = await this.adminRepo.findOne({ where: { email: dto.email } });
    if (!admin) throw new UnauthorizedException('Email ou mot de passe incorrect');

    const passwordValid = await bcrypt.compare(dto.password, admin.password);
    if (!passwordValid) throw new UnauthorizedException('Email ou mot de passe incorrect');

    const payload = { id: admin.id, email: admin.email };
    return { token: this.jwtService.sign(payload) };
  }

  async validateAdmin(id: number) {
    return this.adminRepo.findOne({ where: { id } });
  }
}