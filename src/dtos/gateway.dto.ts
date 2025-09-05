import {
  IsEnum,
  IsIP,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from "class-validator";

export class CreateGatewayDto {
  @IsString()
  @IsNotEmpty()
  serialNumber!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsIP("4")
  ipv4Address!: string;

  @IsEnum(["active", "inactive", "decommissioned"] as const)
  status!: "active" | "inactive" | "decommissioned";

  @IsOptional()
  @IsString()
  location?: string;
}

export class UpdateGatewayDto {
  // serialNumber is intentionally omitted (immutable)
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsIP("4")
  ipv4Address?: string;

  @IsOptional()
  @IsEnum(["active", "inactive", "decommissioned"] as const)
  status?: "active" | "inactive" | "decommissioned";

  @IsOptional()
  @IsString()
  location?: string;
}
