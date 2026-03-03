
import { Controller, Get, Post as PostMethod, Body, Param, Patch, Delete, ParseIntPipe } from '@nestjs/common';

import { Post } from './entities/post.entity';
import { PostsService } from './post.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  getPosts(): Promise<Post[]> {
    return this.postsService.findAll();
  }

  @Get(':id')
  getPost(@Param('id', ParseIntPipe) id: number): Promise<Post> {
    return this.postsService.findOne(id);
  }

  @PostMethod()
  createPost(@Body() body: Partial<Post>): Promise<Post> {
    return this.postsService.create(body);
  }

  @Patch(':id')
  updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<Post>,
  ): Promise<Post> {
    return this.postsService.update(id, body);
  }

  @Delete(':id')
  deletePost(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    return this.postsService.remove(id);
  }
}
