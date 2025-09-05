import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumberString,
  IsUUID,
} from "class-validator";

export class AttachDeviceDto {
  @IsNumberString()
  uid!: string; // bigint as string

  @IsString()
  @IsNotEmpty()
  vendor!: string;

  @IsEnum(["online", "offline", "maintenance"] as const)
  status!: "online" | "offline" | "maintenance";

  @IsOptional()
  deviceTypeId?: number;
}
