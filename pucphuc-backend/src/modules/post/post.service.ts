// src/modules/post/posts.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  // Lấy tất cả bài viết, mới nhất trước
  findAll(): Promise<Post[]> {
    return this.postRepository.find({
      order: { date: 'DESC' },
    });
  }

  // Lấy bài viết theo id
  async findOne(id: number): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Bài viết không tồn tại');
    return post;
  }

  // Tạo bài viết mới
  create(data: Partial<Post>): Promise<Post> {
    const post = this.postRepository.create(data);
    return this.postRepository.save(post);
  }

  // Cập nhật bài viết
  async update(id: number, data: Partial<Post>): Promise<Post> {
    const post = await this.findOne(id); // kiểm tra tồn tại
    Object.assign(post, data);
    return this.postRepository.save(post);
  }

  // Xóa bài viết
  async remove(id: number): Promise<{ message: string }> {
    const post = await this.findOne(id);
    await this.postRepository.remove(post);
    return { message: 'Xóa bài viết thành công' };
  }
}
