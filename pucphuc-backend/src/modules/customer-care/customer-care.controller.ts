import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { CustomerCareService } from './customer-care.service';
import { ContractPdfService } from './pdf/contract-pdf.service';
import { CreateCustomerContractDto } from './dto/create-customer-care.dto';
import moment from 'moment';
import { UpdateCustomerContractDto } from './dto/update-customer-care.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Contract } from './entities/contract.entity';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
// import { InvoicePdfService } from './pdf/InvoicePdfService.service';
// import { ContractPdfService } from './pdf/contract-pdf.service';

@Controller('customer-care')
export class CustomerCareController {
  constructor(
    private readonly customerCareService: CustomerCareService,
    private readonly pdfService: ContractPdfService,
    // private readonly invoicePdfService: InvoicePdfService,
    @InjectRepository(Contract)
    private readonly contractRepo: Repository<Contract>,
  ) {}

  // ✅ Lấy danh sách chăm sóc khách hàng
  @Get()
  async getAll() {
    return this.customerCareService.getCustomerCareList();
  }

  //   @Get('contract/:id/print')
  // async printContract(@Param('id') id: number, @Res() res: Response) {
  //   const contract = await this.customerCareService.findOneContract(id);
  //   return this.invoicePdfService.printContractPdf(contract, res);
  // }
  @UseGuards(JwtAuthGuard)
  @Post('create')
  async createCustomerContract(@Body() dto: CreateCustomerContractDto) {
    return this.customerCareService.createCustomerAndContract(dto);
  }

  @Get('lookup/all')
  async lookupAll(@Query('value') value: string) {
    if (!value) {
      throw new NotFoundException('Vui lòng nhập SĐT, IMEI hoặc Serial');
    }

    const data = await this.customerCareService.lookupWarranty(value);

    if (!data) {
      throw new NotFoundException(
        'Không tìm thấy thông tin bảo hành cho dữ liệu bạn cung cấp',
      );
    }

    // Không cần map lại quá nhiều, chỉ return nguyên mapped object từ service
    return {
      searchType: data.type,
      results: data.results.map((contract) => ({
        ...contract,
        // Nếu muốn, format thêm warrantyStatus
        warrantyStatus:
          new Date(contract.warrantyEnd) > new Date()
            ? `Còn hạn đến ${moment(contract.warrantyEnd).format('DD/MM/YYYY')}`
            : `Hết hạn vào ${moment(contract.warrantyEnd).format('DD/MM/YYYY')}`,
      })),
    };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('update/:id')
  async updateContract(
    @Param('id') id: number,
    @Body() dto: UpdateCustomerContractDto,
  ) {
    return this.customerCareService.updateContract(id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteContract(@Param('id') id: number) {
    const contract = await this.contractRepo.findOne({ where: { id } });
    if (!contract) throw new NotFoundException('Hợp đồng không tồn tại');
    await this.contractRepo.remove(contract);
    return { success: true, message: 'Xóa hợp đồng thành công' };
  }
}
