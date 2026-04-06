import { Controller, Post, Body } from '@nestjs/common';
import { AdminService } from '../services/admin.service';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { LoginAdminDto } from '../dto/login-admin.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('register')
  async register(@Body() dto: CreateAdminDto) {
    const admin = await this.adminService.register(dto);
    return { message: 'Admin créé', admin };
  }

  @Post('login')
  async login(@Body() dto: LoginAdminDto) {
    const token = await this.adminService.login(dto);
    return token;
  }
}