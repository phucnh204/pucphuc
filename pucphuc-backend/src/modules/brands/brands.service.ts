// brands.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from './entities/brand.entity';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(Brand)
    private brandRepo: Repository<Brand>,
  ) {}

  async findAll() {
    return this.brandRepo.find({
      order: { name: 'ASC' },
    });
  }

  async create(name: string) {
  const brand = this.brandRepo.create({ name });
  return this.brandRepo.save(brand);
}

}
