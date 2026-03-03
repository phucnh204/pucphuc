import { Contract } from 'src/modules/customer-care/entities/contract.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column()
  fullname:string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ default: true })
  isActive: boolean;

  // @Column()
  // role: string;
  @Column({ type: 'varchar', length: 20, default: 'staff' })
role: string;


  @Column({ nullable: true })
  refreshToken: string;

   @OneToMany(() => Contract, (contract) => contract.staff)
  contracts: Contract[];
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}