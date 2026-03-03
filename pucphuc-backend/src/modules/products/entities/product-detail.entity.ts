import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Product } from './product.entity';

@Entity('product_details')
export class ProductDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  attribute_name: string; // tên thuộc tính, ví dụ: "IMEI", "Số serial"

  @Column({ type: 'varchar', length: 255 })
  attribute_value: string; // giá trị thuộc tính

  @Column({ type: 'boolean', default: false })
  is_warranty: boolean; // đã bảo hành hay chưa (nếu cần cho tất cả thuộc tính)

 

  @Column({ type: 'text', nullable: true })
  notes: string | null; // thông tin khác

  @ManyToOne(() => Product, (product) => product.details, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' })
  product: Product;
}
