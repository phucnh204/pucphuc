import { Controller, Post, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('products')
  @UseInterceptors(FilesInterceptor('files', 10, {  // max 10 files
    storage: new UploadService().storage(),  // vẫn dùng DI tốt hơn
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max mỗi file
  }))
  uploadProductImages(@UploadedFiles() files?: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      return { status: 'error', message: 'No files uploaded' };
    }

    const urls = files.map((file) => this.uploadService.getFileUrl(file));

    return {
      status: 'success',
      imageUrls: urls,
    };
  }
}
