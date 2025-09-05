import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  Index,
  JoinColumn,
} from "typeorm";
import { TimestampedEntity } from "./BaseEntity";
import { Gateway } from "./Gateway";
import { DeviceType } from "./DeviceType";

export type DeviceStatus = "online" | "offline" | "maintenance";

@Entity("peripheral_devices")
@Unique(["uid"])
export class PeripheralDevice extends TimestampedEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index()
  @Column({ type: "bigint" })
  uid!: string;

  @Column()
  vendor!: string;

  @Column({
    type: "enum",
    enum: ["online", "offline", "maintenance"],
    default: "offline",
  })
  status!: DeviceStatus;

  @Column({ name: "last_seen_at", type: "timestamp", nullable: true })
  lastSeenAt?: Date | null;

  @ManyToOne(() => Gateway, (g) => g.devices, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "gateway_id" })
  gateway?: Gateway | null;

  @ManyToOne(() => DeviceType, (t) => t.devices, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "device_type_id" })
  deviceType?: DeviceType | null;
}
