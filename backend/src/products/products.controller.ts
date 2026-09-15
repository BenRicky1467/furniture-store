import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto/update-product.dto';
import { CreateProductImageDto } from './dto/create-product-image.dto/create-product-image.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(Number(id));
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(Number(id), updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(Number(id));
  }

  @Post(':id/images')
  addImage(
   @Param('id') id: string,
   @Body() createProductImageDto: CreateProductImageDto,
  ) {
   return this.productsService.addImage(
    Number(id),
    createProductImageDto,
   );
  }
    @Get(':id/images')
   getImages(@Param('id') id: string) {
    return this.productsService.getImages(Number(id));
  }

     @Post(':id/images/upload')
  @UseInterceptors(
   FileInterceptor('image', {
     storage: diskStorage({
       destination: './uploads/products',
       filename: (req, file, cb) => {
         const uniqueName =
           `${Date.now()}-${Math.round(Math.random() * 1e9)}` +
           extname(file.originalname);

         cb(null, uniqueName);
       },
     }),
   }),
  )
  async uploadImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
   ) {
    return this.productsService.addImage(Number(id), {
      imageUrl: `/uploads/products/${file.filename}`,
      altText: file.originalname,
    });
  }

  @Delete(':id/images/:imageId')
  deleteImage(
   @Param('id') id: string,
   @Param('imageId') imageId: string,
  ) {
   return this.productsService.deleteImage(
    Number(id),
    Number(imageId),
  );
 }
}
