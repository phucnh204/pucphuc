// import { Injectable } from '@nestjs/common';
// import { Contract } from '../entities/contract.entity';
// import PDFDocument from 'pdfkit';
// import { Response } from 'express';
// import * as path from 'path';

// @Injectable()
// export class InvoicePdfService {
//   async printContractPdf(contract: Contract, res: Response) {
//     const doc = new PDFDocument({ size: 'A4', margin: 40 });

//     // Thiết lập headers trả về PDF trực tiếp
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader(
//       'Content-Disposition',
//       `inline; filename=invoice-${contract.id}.pdf`,
//     );

//     doc.pipe(res); // Pipe trực tiếp đến response

//     // --- Dùng font Unicode hỗ trợ tiếng Việt ---
//     const fontPath = path.join(process.cwd(), 'assets/fonts/Roboto-Regular.ttf');
//     doc.registerFont('Roboto', fontPath);
//     doc.font('Roboto');

//     // --- Header ---
//     doc.fontSize(22).text('HÓA ĐƠN MUA HÀNG', { align: 'center', underline: true });
//     doc.moveDown(1);

//     doc.fontSize(14).text(`Cửa hàng: Nhật Tân`, { align: 'center' });
//     doc.moveDown(1);

//     // --- Thông tin khách hàng ---
//     doc.fontSize(12).text(`Khách hàng: ${contract.customer.name}`);
//     doc.text(`Số điện thoại: ${contract.customer.phone}`);
//     doc.text(`Email: ${contract.customer.email || 'Chưa cung cấp'}`);
//     doc.moveDown(0.5);

//     // --- Thông tin sản phẩm ---
//     doc.text(`Sản phẩm: ${contract.product.name}`);
//     doc.text(`Danh mục: ${contract.product.category?.name || 'Chưa có'}`);
//     doc.text(`Hãng: ${contract.product.brand?.name || 'Chưa có'}`);
//     doc.text(`Giá: ${contract.product.price.toLocaleString()} VND`);
//     doc.moveDown(0.5);

//     // --- Thông tin hợp đồng ---
//     doc.text(`Nhân viên phụ trách: ${contract.staff?.fullname || 'Chưa có'}`);
//     doc.text(
//       `Ngày mua: ${new Date(contract.purchaseDate).toLocaleString()}`,
//     );
//     doc.text(
//       `Bảo hành đến: ${contract.warrantyEnd ? new Date(contract.warrantyEnd).toLocaleDateString() : 'Chưa có'}`,
//     );
//     doc.moveDown(1);

//     // --- Ghi chú ---
//     if (contract.notes) {
//       doc.text(`Ghi chú: ${contract.notes}`);
//     } else {
//       doc.text(`Ghi chú: -`);
//     }

//     // --- Footer ---
//     doc.moveDown(2);
//     doc.text('Cảm ơn quý khách! Hẹn gặp lại.', { align: 'center' });

//     doc.end(); // Kết thúc PDF
//   }
// }
