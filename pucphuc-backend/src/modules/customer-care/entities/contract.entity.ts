import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn, OneToMany } from 'typeorm';
import { Product } from 'src/modules/products/entities/product.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { Customer } from './customer-care.entity';
import { CareHistory } from './care-history.entity';


@Entity('contracts')
export class Contract {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Customer, (customer) => customer.contracts, { eager: true })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @ManyToOne(() => Product, (product) => product.contracts, { eager: true })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => User, (user) => user.contracts, { eager: true })
  @JoinColumn({ name: 'staff_id' })
  staff: User;

  @Column({ type: 'timestamp' })
  purchaseDate: Date;

  @Column({ type: 'timestamp' })
  warrantyEnd: Date;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => CareHistory, (care) => care.contract, { cascade: true })
  careHistory: CareHistory[];
}
