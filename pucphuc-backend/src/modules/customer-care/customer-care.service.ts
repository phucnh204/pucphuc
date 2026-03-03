import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contract } from './entities/contract.entity';
import { CareHistory } from './entities/care-history.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
  CreateCareHistoryDto,
  CreateCustomerContractDto,
} from './dto/create-customer-care.dto';
import { Product } from '../products/entities/product.entity';
import { Customer } from './entities/customer-care.entity';
import { UpdateCustomerContractDto } from './dto/update-customer-care.dto';
import { ContractPdfService } from './pdf/contract-pdf.service';
import moment from 'moment';

@Injectable()
export class CustomerCareService {
  constructor(
    @InjectRepository(CareHistory)
    private readonly careRepo: Repository<CareHistory>,
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
    @InjectRepository(Contract)
    private readonly contractRepo: Repository<Contract>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,

    private readonly pdfService: ContractPdfService,
  ) {}

  async createCustomerAndContract(dto: CreateCustomerContractDto) {
    const customer = this.customerRepo.create({
      name: dto.customerName,
      phone: dto.customerPhone,
      email: dto.customerEmail,
    });
    await this.customerRepo.save(customer);

    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    if (!product) throw new NotFoundException('Product không tồn tại');

    // 🔹 Kiểm tra còn hàng không
    if (product.quantity <= 0) {
      throw new NotFoundException('Sản phẩm đã hết hàng');
    }

    const staff = await this.userRepo.findOne({ where: { id: dto.staffId } });
    if (!staff) throw new NotFoundException('Staff không tồn tại');

    const contract = this.contractRepo.create({
      customer,
      product,
      staff,
      purchaseDate: new Date(dto.purchaseDate),
      warrantyEnd: new Date(dto.warrantyEnd),
    });
    await this.contractRepo.save(contract);

    // 🔹 Trừ số lượng sản phẩm
    product.quantity = Math.max(0, (product.quantity || 0) - 1);
    await this.productRepo.save(product);

    // 🔹 Tạo PDF ngay sau khi tạo hợp đồng
    const pdfPath = await this.pdfService.generateContractPdf(contract);

    // Trả về hợp đồng + đường dẫn PDF
    return { customer, contract, pdfPath };
  }

  // 2️⃣ Lấy danh sách hợp đồng
  async getCustomerCareList() {
    return this.contractRepo.find({
      relations: [
        'customer',
        'product',
        'product.brand',
        'product.category',
        'staff',
      ],
      order: { id: 'DESC' },
    });
  }

  // 3️⃣ Tìm 1 hợp đồng (dùng để xuất PDF)
  async findOneContract(id: number): Promise<Contract> {
    const contract = await this.contractRepo.findOne({
      where: { id },
      relations: [
        'customer',
        'product',
        'product.brand',
        'product.category',
        'staff',
      ],
    });
    if (!contract) throw new NotFoundException('Không tìm thấy hợp đồng');
    return contract;
  }

  // 4️⃣ Thêm ghi chú lịch sử CSKH
  async addCareHistory(dto: CreateCareHistoryDto) {
    const contract = await this.findOneContract(dto.contractId);
    const staff = await this.userRepo.findOne({ where: { id: dto.staffId } });
    if (!staff) throw new NotFoundException('Staff không tồn tại');

    const care = this.careRepo.create({
      contract,
      staff,
      note: dto.note,
      type: dto.type,
    });
    return this.careRepo.save(care);
  }

  // 5️⃣ Lấy lịch sử CSKH theo hợp đồng
  async getCareHistory(contractId: number) {
    return this.careRepo.find({
      where: { contract: { id: contractId } },
      relations: ['staff'],
      order: { createdAt: 'DESC' },
    });
  }

  // Tra cứu theo số điện thoại
  async findByCustomerPhone(phone: string) {
    return this.contractRepo.find({
      where: { customer: { phone } },
      relations: ['customer', 'product', 'staff'],
      order: { purchaseDate: 'DESC' },
    });
  }

  async updateContract(id: number, dto: UpdateCustomerContractDto) {
    const contract = await this.contractRepo.findOne({
      where: { id },
      relations: ['customer', 'product', 'staff'],
    });
    if (!contract) throw new NotFoundException('Hợp đồng không tồn tại');

    // Cập nhật thông tin khách hàng
    if (dto.customerName) contract.customer.name = dto.customerName;
    if (dto.customerPhone) contract.customer.phone = dto.customerPhone;
    await this.customerRepo.save(contract.customer);

    // Cập nhật sản phẩm nếu có
    if (dto.productId) {
      const product = await this.productRepo.findOne({
        where: { id: dto.productId },
      });
      if (!product) throw new NotFoundException('Sản phẩm không tồn tại');
      contract.product = product;
    }

    // Cập nhật ngày bảo hành nếu có
    if (dto.warrantyEnd) contract.warrantyEnd = new Date(dto.warrantyEnd);

    return this.contractRepo.save(contract);
  }

  // async lookupWarranty(value: string) {
  //   // 👉 1. Tra cứu theo SĐT
  //   const byPhone = await this.contractRepo.find({
  //     where: { customer: { phone: value } },
  //     relations: [
  //       'customer',
  //       'product',
  //       'product.details',
  //       'product.brand',
  //       'product.category',
  //       'staff',
  //     ],
  //     order: { purchaseDate: 'DESC' },
  //   });

  //   if (byPhone.length > 0) {
  //     return { type: 'phone', results: byPhone };
  //   }

  //   // 👉 2. Tra cứu theo IMEI hoặc Serial
  //   const byCode = await this.contractRepo
  // .createQueryBuilder('contract')
  // .leftJoinAndSelect('contract.customer', 'customer')
  // .leftJoinAndSelect('contract.product', 'product')
  // .addSelect(['product.imei', 'product.serial_number'])
  // .leftJoinAndSelect('product.details', 'details')
  // .leftJoinAndSelect('product.brand', 'brand')
  // .leftJoinAndSelect('product.category', 'category')
  // .leftJoinAndSelect('contract.staff', 'staff')
  // .where('product.imei = :value OR product.serial_number = :value', { value })
  // .orderBy('contract.purchaseDate', 'DESC')
  // .getMany();

  //   if (byCode.length > 0) {
  //     return { type: 'imei-or-serial', results: byCode };
  //   }

  //   // ❌ Không tìm thấy gì
  //   return null;
  // }

  async lookupWarranty(value: string) {
    // 👉 1. Tra cứu theo SĐT
    const byPhone = await this.contractRepo.find({
      where: { customer: { phone: value } },
      relations: [
        'customer',
        'product',
        'product.details',
        'product.brand',
        'product.category',
        'staff',
      ],
      order: { purchaseDate: 'DESC' },
    });

    const mappedByPhone = byPhone.map((c) => ({
      contractId: c.id,
      product: c.product.name,
      category: c.product.category?.name || null,
      brand: c.product.brand?.name || null,
      customerName: c.customer.name,
      customerPhone: c.customer.phone,
      purchaseDate: c.purchaseDate,
      warrantyEnd: c.warrantyEnd,
      warrantyStatus:
        new Date(c.warrantyEnd) > new Date()
          ? `Còn hạn đến ${moment(c.warrantyEnd).format('DD/MM/YYYY')}`
          : `Hết hạn vào ${moment(c.warrantyEnd).format('DD/MM/YYYY')}`,
      imei: c.product.imei || null,
      serial_number: c.product.serial_number || null,
      details:
        c.product.details?.map((d) => ({
          id: d.id,
          attribute_name: d.attribute_name,
          attribute_value: d.attribute_value,
          is_warranty: d.is_warranty,
          notes: d.notes,
        })) || [],
    }));

    if (mappedByPhone.length > 0) {
      return { type: 'phone', results: mappedByPhone };
    }

    // 👉 2. Tra cứu theo IMEI hoặc Serial
    const byCode = await this.contractRepo
      .createQueryBuilder('contract')
      .leftJoinAndSelect('contract.customer', 'customer')
      .leftJoinAndSelect('contract.product', 'product')
      .addSelect(['product.imei', 'product.serial_number'])
      .leftJoinAndSelect('product.details', 'details')
      .leftJoinAndSelect('product.brand', 'brand')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('contract.staff', 'staff')
      .where('product.imei = :value OR product.serial_number = :value', {
        value,
      })
      .orderBy('contract.purchaseDate', 'DESC')
      .getMany();

    const mappedByCode = byCode.map((c) => ({
      contractId: c.id,
      product: c.product.name,
      category: c.product.category?.name || null,
      brand: c.product.brand?.name || null,
      customerName: c.customer.name,
      customerPhone: c.customer.phone,
      purchaseDate: c.purchaseDate,
      warrantyEnd: c.warrantyEnd,
      warrantyStatus:
        new Date(c.warrantyEnd) > new Date()
          ? `Còn hạn đến ${moment(c.warrantyEnd).format('DD/MM/YYYY')}`
          : `Hết hạn vào ${moment(c.warrantyEnd).format('DD/MM/YYYY')}`,
      imei: c.product.imei || null,
      serial_number: c.product.serial_number || null,
      details:
        c.product.details?.map((d) => ({
          id: d.id,
          attribute_name: d.attribute_name,
          attribute_value: d.attribute_value,
          is_warranty: d.is_warranty,
          notes: d.notes,
          
        })) || [],
    }));

    if (mappedByCode.length > 0) {
      return { type: 'imei-or-serial', results: mappedByCode };
    }

    // ❌ Không tìm thấy gì
    return null;
  }
}
