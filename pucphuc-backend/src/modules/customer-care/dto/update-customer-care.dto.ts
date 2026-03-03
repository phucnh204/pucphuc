
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateCustomerContractDto {
  @IsString()
  @IsOptional()
  customerName?: string;

  @IsString()
  @IsOptional()
  customerPhone?: string;

  @IsInt()
  @IsOptional()
  productId?: number;

  @IsOptional()
  warrantyEnd?: string; // ISO string
}
