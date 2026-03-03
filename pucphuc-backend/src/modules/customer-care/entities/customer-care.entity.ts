import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from "typeorm";
import { Contract } from "./contract.entity";

@Entity("customers")
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true, type: "text" })
  address: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Contract, (contract) => contract.customer)
  contracts: Contract[];
}
