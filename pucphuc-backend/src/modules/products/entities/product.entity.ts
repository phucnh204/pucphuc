// import { Brand } from 'src/modules/brands/entities/brand.entity';
// import { Category } from 'src/modules/categories/entities/category.entity';
// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   OneToMany,
//   JoinColumn,
//   CreateDateColumn,
// } from 'typeorm';
// import { ProductDetail } from './product-detail.entity';
// import { ProductImage } from './product-image.entity';
// import { User } from 'src/modules/users/entities/user.entity';
// import { Contract } from 'src/modules/customer-care/entities/contract.entity';

// @Entity('products')
// export class Product {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   name: string;

//   // @Column({ unique: true })
//   // slug: string;

//   @Column('decimal', { precision: 15, scale: 2 })
//   price: number;

//   @Column('decimal', { precision: 15, scale: 2, nullable: true })
//   old_price: number;

//   @Column({ nullable: true })
//   discount: number;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   image: string | null;

//   @Column({ type: 'text', nullable: true })
//   description: string;

//   @Column({ nullable: true })
//   gift: string;

//   @Column({ nullable: true })
//   gift_type: string;

//   @Column({ default: true })
//   isActive: boolean;

//   @Column({ type: 'int', default: 1 })
//   quantity: number;

//   @CreateDateColumn({ type: 'timestamp' })
//   imported_at: Date;

//   @ManyToOne(() => User, { eager: true, nullable: true })
//   @JoinColumn({ name: 'imported_by_id' })
//   imported_by: User | null;

//   @ManyToOne(() => Category, { nullable: true })
//   @JoinColumn({ name: 'category_id' })
//   category: Category | null;

//   @ManyToOne(() => Brand, { nullable: true })
//   @JoinColumn({ name: 'brand_id' })
//   brand: Brand | null;

//   @OneToMany(() => ProductDetail, (detail) => detail.product, { cascade: true })
//   details: ProductDetail[];

//   @OneToMany(() => ProductImage, (image) => image.product, { cascade: true })
//   images: ProductImage[];

//   @OneToMany(() => Contract, (contract) => contract.product)
//   contracts: Contract[];

//   // @ManyToOne(() => User, { eager: true, nullable: true })
//   // @JoinColumn({ name: 'imported_by_id' })
//   // imported_by: User | null;
// }
import { Brand } from 'src/modules/brands/entities/brand.entity';
import { Category } from 'src/modules/categories/entities/category.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { ProductDetail } from './product-detail.entity';
import { ProductImage } from './product-image.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { Contract } from 'src/modules/customer-care/entities/contract.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal', { precision: 15, scale: 2 })
  price: number;

  @Column('decimal', { precision: 15, scale: 2, nullable: true })
  old_price: number;

  @Column({ nullable: true })
  discount: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string | null;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  gift: string;

  @Column({ nullable: true })
  gift_type: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  // @Column({ unique: true , nullable: true})
  // slug: string;

  @CreateDateColumn({ type: 'timestamp' })
  imported_at: Date;
  @Column({ type: 'varchar', length: 255, nullable: true, unique: true })
  imei: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, unique: true })
  serial_number: string | null;
  @ManyToOne(() => User, { eager: true, nullable: true })
  @JoinColumn({ name: 'imported_by_id' })
  imported_by: User | null;

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  category: Category | null;

  @ManyToOne(() => Brand, { nullable: true })
  @JoinColumn({ name: 'brand_id' })
  brand: Brand | null;

  @OneToMany(() => ProductDetail, (detail) => detail.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  details: ProductDetail[];

  @OneToMany(() => ProductImage, (image) => image.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  images: ProductImage[];

  // ✅ Không cascade cho contracts - để bảo vệ dữ liệu
  @OneToMany(() => Contract, (contract) => contract.product)
  contracts: Contract[];
}
