import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Gateway } from "./Gateway";

@Entity("gateway_logs")
export class GatewayLog {
  @PrimaryGeneratedColumn("increment")
  id!: number;

  @ManyToOne(() => Gateway, (g) => g.logs, {
    onDelete: "SET NULL",
    nullable: true,
  })
  @JoinColumn({ name: "gateway_id" })
  gateway?: Gateway | null;

  @Column()
  action!: string;

  @Column({ type: "jsonb", nullable: true })
  details?: Record<string, any>;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
