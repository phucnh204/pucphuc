import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoryRepo.create(createCategoryDto);
    return this.categoryRepo.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepo.find({ relations: ['products'] });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepo.findOne({
      where: { id },
      relations: ['products'],
    });
    if (!category) throw new NotFoundException(`Category #${id} not found`);
    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return this.categoryRepo.save(category);
  }

  async remove(id: number) {
    const category = await this.findOne(id);

    if (category.products?.length) {
      const list = category.products.map((p) => `- ${p.name}`).join('\n');
      const message = `Không thể xóa danh mục "${category.name}" vì đang có ${category.products.length} sản phẩm:\n${list}`;
      throw new BadRequestException(message);
    }

    // Nếu không có sản phẩm thì cho phép xóa
    return this.categoryRepo.remove(category);
  }

  // Cập nhật isActive riêng
  async toggleActive(id: number, isActive: boolean): Promise<Category> {
    const category = await this.findOne(id);
    category.isActive = isActive;
    return this.categoryRepo.save(category);
  }
}
