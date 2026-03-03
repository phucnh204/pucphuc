
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CustomerCareController } from "./customer-care.controller";
import { CustomerCareService } from "./customer-care.service";

import { Contract } from "./entities/contract.entity";
import { Customer } from "./entities/customer-care.entity";
import { Product } from "../products/entities/product.entity";
import { CareHistory } from "./entities/care-history.entity";
import { ContractPdfService } from "./pdf/contract-pdf.service";
import { User } from "../users/entities/user.entity";
// import { InvoicePdfService } from "./pdf/InvoicePdfService.service";

@Module({
  imports: [TypeOrmModule.forFeature([Customer, Product, Contract,CareHistory,User])],
  controllers: [CustomerCareController],
  providers: [CustomerCareService, ContractPdfService], 
  exports: [CustomerCareService], 
})
export class CustomerCareModule {}
