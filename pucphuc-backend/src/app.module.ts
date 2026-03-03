// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { ConfigModule } from '@nestjs/config';
// import { UsersModule } from './modules/users/users.module';
// import { AuthModule } from './modules/auth/auth.module';
// import { CategoriesModule } from './modules/categories/categories.module';
// import { ProductsModule } from './modules/products/products.module';
// import { BrandsModule } from './modules/brands/brands.module';
// import { PostModule } from './modules/post/post.module';
// import { ProductsModule as ProductsModuleAdmin } from './modules/quanly/products/products.module';
// import { UploadModule } from './modules/upload/upload.module';
// import { CustomerCareModule } from './modules/customer-care/customer-care.module';
// import { BannersModule } from './modules/banner/banner.module';

// @Module({
//   imports: [
//     ConfigModule.forRoot({
//       isGlobal: true,
//     }),
//     // TypeOrmModule.forRoot({
//     //   type: 'mysql',
//     //   host: 'localhost',
//     //   port: 3306,
//     //   username: 'root',
//     //   password: '123456',
//     //   database: 'nhuttanstore',
//     //   autoLoadEntities: true,
//     //   synchronize: true,
//     // }),

//     TypeOrmModule.forRoot({
//   type: 'mysql',
//   host: process.env.DB_HOST,
//   port: Number(process.env.DB_PORT),
//   username: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
//   autoLoadEntities: true,
//   synchronize: true,
// })
// ,
//     UploadModule,
//     UsersModule,
//     AuthModule,
//     CategoriesModule,
//     ProductsModule,
//     BrandsModule,
//     PostModule,
//     ProductsModuleAdmin,
//     CustomerCareModule,
//     BannersModule,
//   ],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductsModule } from './modules/products/products.module';
import { BrandsModule } from './modules/brands/brands.module';
import { PostModule } from './modules/post/post.module';
import { ProductsModule as ProductsModuleAdmin } from './modules/quanly/products/products.module';
import { UploadModule } from './modules/upload/upload.module';
import { CustomerCareModule } from './modules/customer-care/customer-care.module';
import { BannersModule } from './modules/banner/banner.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // TypeOrmModule.forRoot({
    //   type: 'mysql',
    //   host: 'localhost',
    //   port: 3306,
    //   username: 'root',
    //   password: '123456',
    //   database: 'nhuttanstore',
    //   autoLoadEntities: true,
    //   synchronize: true,
    // }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    UploadModule,
    UsersModule,
    AuthModule,
    CategoriesModule,
    ProductsModule,
    BrandsModule,
    PostModule,
    ProductsModuleAdmin,
    CustomerCareModule,
    BannersModule,
  ],
})
export class AppModule {}
