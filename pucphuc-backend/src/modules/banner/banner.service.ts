import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';
import { Banner } from './entities/banner.entity';

@Injectable()
export class BannersService {
  constructor(
    @InjectRepository(Banner)
    private bannerRepo: Repository<Banner>,
  ) {}

  findAll(): Promise<Banner[]> {
    return this.bannerRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number): Promise<Banner> {
    const banner = await this.bannerRepo.findOneBy({ id });
    if (!banner) throw new NotFoundException(`Banner ${id} not found`);
    return banner;
  }

  async create(dto: CreateBannerDto): Promise<Banner> {
    const banner = this.bannerRepo.create(dto);
    return this.bannerRepo.save(banner);
  }

  async update(id: number, dto: UpdateBannerDto): Promise<Banner> {
    const banner = await this.bannerRepo.findOneBy({ id });
    if (!banner) throw new NotFoundException(`Banner ${id} not found`);
    Object.assign(banner, dto);
    return this.bannerRepo.save(banner);
  }

  async remove(id: number): Promise<void> {
    const banner = await this.bannerRepo.findOneBy({ id });
    if (!banner) throw new NotFoundException(`Banner ${id} not found`);
    await this.bannerRepo.delete(id);
  }
}
