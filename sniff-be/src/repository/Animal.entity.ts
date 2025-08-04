import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  JoinColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AnimalImage } from './AnimalImage.entity';
import { Location } from './Location.entity';
import {
  AnimalSex,
  AnimalStatus,
  AnimalType,
  sizeOption,
} from '../types/interface';

@Entity()
export class Animal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: AnimalSex,
    default: AnimalSex.MALE,
  })
  sex: AnimalSex;

  @Column()
  breed: string;

  @Column()
  color: string;

  @Column({ type: 'double precision', nullable: true })
  age: number | null;

  @Column()
  sterilized: boolean;

  @Column({ nullable: true })
  diseases: string | null;

  @Column({
    type: 'enum',
    enum: AnimalStatus,
    default: AnimalStatus.LOST,
  })
  status: AnimalStatus;

  @Column()
  locationId: number;

  @ManyToOne(() => Location, (location) => location.animals)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @Column({ nullable: true })
  userId: number | null;

  @Column()
  phone: string;

  @OneToMany(() => AnimalImage, (animalImage) => animalImage.animal, {
    nullable: true,
  })
  images: AnimalImage[];

  @Column({ nullable: true })
  attributes: string | null;

  @Column({
    type: 'enum',
    enum: sizeOption,
    nullable: true,
  })
  size: string | null;

  @Column({
    type: 'enum',
    enum: AnimalType,
    default: AnimalType.OTHER,
  })
  type: AnimalType;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
