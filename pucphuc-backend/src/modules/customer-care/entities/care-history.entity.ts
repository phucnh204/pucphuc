import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Contract } from './contract.entity';
import { User } from 'src/modules/users/entities/user.entity';

@Entity('care_history')
export class CareHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Contract, (contract) => contract.careHistory)
  @JoinColumn({ name: 'contract_id' })
  contract: Contract;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'staff_id' })
  staff: User;

  @Column({ type: 'text' })
  note: string;

  @Column({ default: 'Gọi điện' })
  type: string; // "Gọi điện", "Bảo trì", "Nhắc bảo hành", ...

  @CreateDateColumn()
  createdAt: Date;
}
