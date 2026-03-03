import { ProductService } from './products.service';
import { ProductController } from './products.controller';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductDetail } from './entities/product-detail.entity';
import { ProductImage } from './entities/product-image.entity';
import { Category } from '../categories/entities/category.entity';
import { Brand } from '../brands/entities/brand.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, ProductDetail, ProductImage,Category,Brand])],
  providers: [ProductService],      
  controllers: [ProductController], 
  exports: [ProductService],        
})
export class ProductsModule {}
