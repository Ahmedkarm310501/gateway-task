import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  Index,
} from "typeorm";
import { TimestampedEntity } from "./BaseEntity";
import { PeripheralDevice } from "./PeripheralDevice";
import { GatewayLog } from "./GatewayLog";

export type GatewayStatus = "active" | "inactive" | "decommissioned";

@Entity("gateways")
@Unique(["serialNumber"])
@Unique(["ipv4Address"])
export class Gateway extends TimestampedEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "serial_number" })
  serialNumber!: string;

  @Column()
  name!: string;

  @Index()
  @Column({ name: "ipv4_address" })
  ipv4Address!: string;

  @Column({
    type: "enum",
    enum: ["active", "inactive", "decommissioned"],
    default: "active",
  })
  status!: GatewayStatus;

  @Column({ nullable: true })
  location?: string;

  @OneToMany(() => PeripheralDevice, (d) => d.gateway, {
    cascade: ["insert", "update"],
  })
  devices!: PeripheralDevice[];

  @OneToMany(() => GatewayLog, (l) => l.gateway, { cascade: true })
  logs!: GatewayLog[];
}
