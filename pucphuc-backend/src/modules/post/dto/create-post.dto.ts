import { IsString, IsUrl, IsDateString } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsUrl()
  url: string;

  @IsString()
  image?: string;

  @IsDateString()
  date: string; // 'YYYY-MM-DD'
}
