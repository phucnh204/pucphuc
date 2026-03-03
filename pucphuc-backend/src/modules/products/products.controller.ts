import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { ProductService } from './products.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // @Get()
  // async findAll() {
  //   const data = await this.productService.findAll();
  //   return { status: 'success', message: 'Tất cả sản phẩm', data };
  // }

  @Get('category/:slug')
  async getByCategory(
    @Param('slug') slug: string,
    @Query('page', ParseIntPipe) page = 1,
    @Query('limit', ParseIntPipe) limit = 5,
  ) {
    const { total, data } = await this.productService.findByCategory(
      slug,
      page,
      limit,
    );

    return {
      status: 'success',
      category: slug,
      total,
      page,
      limit,
      data,
    };
  }

  // @Get(':id')
  // async findOne(@Param('id', ParseIntPipe) id: number) {
  //   const product = await this.productService.findOne(id);
  //   return { status: 'success', message: 'Chi tiết sản phẩm', data: product };
  // }

  // @Get(':id')
  @Get('detail/:id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const product = await this.productService.findOne(id);

    return {
      status: 'success',
      message: 'Chi tiết sản phẩm',
      data: product,
    };
  }

  // @Get('slug/:slug')
  // async findBySlug(@Param('slug') slug: string) {
  //   const product = await this.productService.findBySlug(slug);

  //   return {
  //     status: 'success',
  //     message: 'Chi tiết sản phẩm',
  //     data: product,
  //   };
  // }

  @Get('search')
  async searchProducts(
    @Query('keyword') keyword: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    page = Number(page) || 1;
    limit = Number(limit) || 10;

    const { total, data } = await this.productService.search(
      keyword,
      page,
      limit,
    );

    return {
      status: 'success',
      keyword,
      page,
      limit,
      total,
      data,
    };
  }
}
