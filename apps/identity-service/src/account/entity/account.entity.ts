import { Role } from 'libs/common';
import { IAccount } from '../interface/account.interface';
import {
  Column,
  CreateDateColumn,
  Entity,
  // OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { RefreshTokenEntity } from '../../refresh-token/entity/refreshToken.entity';

@Entity('accounts')
export class AccountEntity implements IAccount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  full_name: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true, nullable: true })
  phone_number: string;

  @Column({ nullable: true })
  password_hash: string;

  @Column({ type: 'enum', enum: Role, default: Role.DRIVER })
  role: Role;

  @Column({ default: false })
  is_verified: boolean;

  @Column({ default: true })
  is_active: boolean;

  @Column({ default: false })
  is_oauth2: boolean;

  @Column({ nullable: true })
  avatar_url: string;

  @Column({ nullable: true, unique: true })
  google_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => RefreshTokenEntity, (refresh_token) => refresh_token.account)
  refresh_token: RefreshTokenEntity;

  // @OneToMany(() => VehicleEntity, (vehicle) => vehicle.account)
  // vehicles: VehicleEntity[];

  // @OneToMany(() => UserSubscriptionsEntity, (user_subscription) => user_subscription.account)
  // user_subscriptions: UserSubscriptionsEntity[];

  // @OneToOne(() => StaffEntity, (staff) => staff.account)
  // staff: StaffEntity;

  // @OneToMany(() => TransactionEntity, (transaction) => transaction.account)
  // transactions: TransactionEntity[];

  // @OneToMany(() => ReservationEntity, (reservation) => reservation.account)
  // reservations: ReservationEntity[];

  // @OneToMany(() => OrderEntity, (order) => order.account)
  // orders: OrderEntity[];
}
