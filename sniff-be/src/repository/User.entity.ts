import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';
import { Organization } from './Organization.entity';
import { Location } from './Location.entity';
import { Provider } from './Provider.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  password: string | null;

  @Column({ nullable: true })
  email: string | null;

  @Column({ nullable: true })
  locationId: number;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  providerId: number;

  @Column({ type: 'boolean', default: false })
  isEmailConfirmed: boolean;

  @OneToMany(() => Organization, (organization) => organization.user)
  organizations: Organization[];

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @OneToOne(() => Provider, (provider) => provider.user, { cascade: true })
  @JoinColumn({ name: 'providerId' })
  provider: Provider;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
