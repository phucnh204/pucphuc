import { Injectable } from '@nestjs/common';
import { diskStorage } from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { extname } from 'path';

@Injectable()
export class UploadService {
  private readonly uploadPath = './uploads/products';

  storage() {
    return diskStorage({
      destination: this.uploadPath,
      filename: (_, file, callback) => {
        const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
        callback(null, uniqueName);
      },
    });
  }

  getFileUrl(file: Express.Multer.File) {
    return `/uploads/products/${file.filename}`;
  }
}


