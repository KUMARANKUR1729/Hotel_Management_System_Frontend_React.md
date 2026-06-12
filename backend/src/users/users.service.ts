import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { page?: number; limit?: number; role?: string }) {
    const { page = 1, limit = 20, role } = query;
    const where: Record<string, unknown> = { deletedAt: null };
    if (role) where.role = role;

    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        select: { id: true, email: true, fullName: true, phone: true, role: true, status: true, lastLoginAt: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return { data, meta: { page, limit, total } };
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, fullName: true, phone: true, role: true, status: true, lastLoginAt: true, createdAt: true },
    });
  }

  async create(body: { email: string; name: string; password: string; role?: string }) {
    const passwordHash = await argon2.hash(body.password);
    return this.prisma.user.create({
      data: {
        email: body.email,
        fullName: body.name,
        passwordHash,
        role: (body.role as 'ADMIN' | 'MANAGER' | 'RECEPTIONIST' | 'HOUSEKEEPING' | 'ACCOUNTANT') || 'RECEPTIONIST',
      },
      select: { id: true, email: true, fullName: true, role: true, status: true, createdAt: true },
    });
  }

  async update(id: string, body: { name?: string; role?: string }) {
    const data: Record<string, unknown> = {};
    if (body.name) data.fullName = body.name;
    if (body.role) data.role = body.role;

    return this.prisma.user.update({
      where: { id },
      data,
      select: { id: true, email: true, fullName: true, role: true, status: true },
    });
  }
}
