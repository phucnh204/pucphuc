// brands.controller.ts
import { Body, Controller, Get, Post } from '@nestjs/common';
import { BrandsService } from './brands.service';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @Get()
  async getAll() {
    const data = await this.brandsService.findAll();
    return {
      status: 'success',
      message: 'Danh sách thương hiệu',
      data,
    };
  }

   @Post()
  async create(@Body() body: { name: string }) {
    const brand = await this.brandsService.create(body.name);
    return { status: 'success', message: 'Tạo thương hiệu thành công', data: brand };
  }
}
