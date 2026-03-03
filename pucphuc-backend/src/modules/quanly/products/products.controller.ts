import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
  Request,
  NotFoundException,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import { Repository } from 'typeorm';

 @UseGuards(JwtAuthGuard)
@Controller('admin/products')
export class ProductAdminController {
  constructor(
    private readonly productService: ProductsService,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // 📍 Route: GET /admin/products/attributes
  @Get('attributes')
  async getAttributes() {
    const data = await this.productService.getAttributes();
    return {
      status: 'success',
      message: 'Danh sách thuộc tính sản phẩm',
      data,
    };
  }

  // 📍 Route: GET /admin/products
  @Get()
  async findAllForAdmin() {
    const data = await this.productService.findAllForAdmin();
    return {
      status: 'success',
      message: 'Danh sách sản phẩm (admin/staff)',
      data,
    };
  }

  // 📍 Route: POST /admin/products
  @Post()
  async create(@Body() body: any) {
    const { user_id, ...productData } = body;

    // Tìm user từ DB
    const user = await this.userRepo.findOne({ where: { id: user_id } });

    // console.log(user)
    if (!user) {
      throw new NotFoundException('Người dùng không tồn tại');
    }

    // Gọi service với productData và user entity
    return this.productService.create(productData, user);
  }

  // 📍 Route: PATCH /admin/products/:id
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.productService.update(id, body);
  }

  // 📍 Route: PATCH /admin/products/:id/active
  @Patch(':id/active')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('isActive') isActive: boolean,
  ) {
    return this.productService.updateStatus(id, isActive);
  }

  // 📍 Route: DELETE /admin/products/:id
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.productService.remove(id);
  }
}
