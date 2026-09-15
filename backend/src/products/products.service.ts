import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto/create-product.dto';
import { CreateProductImageDto } from './dto/create-product-image.dto/create-product-image.dto';
import { UpdateProductDto } from './dto/update-product.dto/update-product.dto';
@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: createProductDto,
    });
  }
  async addImage(id: number, createProductImageDto: CreateProductImageDto) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  return this.prisma.productImage.create({
    data: {
      productId: id,
      ...createProductImageDto,
     },
   });
  }
  async getImages(id: number) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

   if (!product) {
    throw new NotFoundException(`Product with ID ${id} not found`);
   }

   return this.prisma.productImage.findMany({
    where: { productId: id },
    orderBy: { sortOrder: 'asc' },
    });
  }

  async deleteImage(id: number, imageId: number) {
   const image = await this.prisma.productImage.findFirst({
    where: {
      id: imageId,
      productId: id,
    },
  });

  if (!image) {
    throw new NotFoundException(
      `Image with ID ${imageId} not found for product ${id}`,
    );
  }

  return this.prisma.productImage.delete({
    where: { id: imageId },
  });
 }
  async findOne(id: number) {
  const product = await this.prisma.product.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
      images: true,
    },
  });

  if (!product) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  return product;
  }
  async remove(id: number) {
  const product = await this.prisma.product.findUnique({
    where: { id },
   });

   if (!product) {
    throw new NotFoundException(`Product with ID ${id} not found`);
   }

   return this.prisma.product.delete({
     where: { id },
   });
 }

async update(id: number, updateProductDto: UpdateProductDto) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  return this.prisma.product.update({
    where: { id },
    data: updateProductDto,
    include: {
      category: true,
      images: true,
    },
  });
}
  async findAll() {
    return this.prisma.product.findMany({
      include: {
        category: true,
        images: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
