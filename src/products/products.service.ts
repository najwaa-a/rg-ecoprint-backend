import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }
    return product;
  }

  create(data: {
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
  }) {
    return this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: Number(data.price),
        category: data.category,
        stock: Number(data.stock),
      },
    });
  }

  async update(
    id: number,
    data: Partial<{
      name: string;
      description: string;
      price: number;
      category: string;
      stock: number;
    }>,
  ) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: {
        ...data,
        ...(data.price !== undefined ? { price: Number(data.price) } : {}),
        ...(data.stock !== undefined ? { stock: Number(data.stock) } : {}),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async getStats() {
    const totalProducts = await this.prisma.product.count();
    return { totalProducts };
  }
}
