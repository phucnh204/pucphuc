import { Injectable } from '@nestjs/common';
import { Contract } from '../entities/contract.entity';
import PDFDocument from 'pdfkit';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ContractPdfService {
  async generateContractPdf(contract: Contract): Promise<string> {
    const doc = new PDFDocument();
    const fileName = `contract-${contract.id}.pdf`;
    const filePath = path.join(process.cwd(), 'uploads/pdf', fileName);

    // Đảm bảo thư mục tồn tại
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Header
    doc.fontSize(20).text('HỢP ĐỒNG MUA BÁN SẢN PHẨM', { align: 'center' });
    doc.moveDown(1);

    // Thông tin khách hàng
    doc.fontSize(12).text(`Khách hàng: ${contract.customer.name}`);
    doc.text(`Số điện thoại: ${contract.customer.phone}`);
    doc.text(`Email: ${contract.customer.email}`);
    doc.moveDown(1);

    // Thông tin sản phẩm
    doc.text(`Sản phẩm: ${contract.product.name}`);
    doc.text(`Danh mục: ${contract.product.category?.name}`);
    doc.text(`Hãng: ${contract.product.brand?.name}`);
    doc.text(`Giá: ${contract.product.price.toLocaleString()} VND`);
    doc.moveDown(1);

    // Thông tin hợp đồng
    doc.text(`Nhân viên phụ trách: ${contract.staff?.fullname}`);
    doc.text(`Ngày mua: ${new Date(contract.purchaseDate).toLocaleString()}`);
    doc.text(`Bảo hành đến: ${new Date(contract.warrantyEnd).toLocaleString()}`);
    doc.moveDown(1);

    if (contract.notes) {
      doc.text(`Ghi chú: ${contract.notes}`);
    }

    // Footer
    doc.moveDown(2);
    doc.text('Xin cảm ơn Quý khách!', { align: 'center' });

    doc.end();

    return new Promise((resolve) => {
      stream.on('finish', () => resolve(filePath));
    });
  }
}
