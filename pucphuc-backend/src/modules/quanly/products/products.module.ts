import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProductAdminController } from './products.controller';
import { ProductsService } from './products.service';
import { Product } from 'src/modules/products/entities/product.entity';
import { Category } from 'src/modules/categories/entities/category.entity';
import { AuthModule } from 'src/modules/auth/auth.module';
import { ProductImage } from 'src/modules/products/entities/product-image.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { ProductDetail } from 'src/modules/products/entities/product-detail.entity';
import { Brand } from 'src/modules/brands/entities/brand.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product,
      Category,
      ProductImage,
      User,
      ProductDetail,
      Brand,
    ]),
    AuthModule,
  ],
  controllers: [ProductAdminController],
  providers: [ProductsService],
})
export class ProductsModule {}
