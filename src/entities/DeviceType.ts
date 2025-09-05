import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { PeripheralDevice } from "./PeripheralDevice";

@Entity("device_types")
@Unique(["name"])
export class DeviceType {
  @PrimaryGeneratedColumn("increment")
  id!: number;

  @Column()
  name!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @OneToMany(() => PeripheralDevice, (d) => d.deviceType)
  devices!: PeripheralDevice[];
}
