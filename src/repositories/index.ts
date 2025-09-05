import { AppDataSource } from "../config/data-source";
import { Gateway } from "../entities/Gateway";
import { PeripheralDevice } from "../entities/PeripheralDevice";
import { DeviceType } from "../entities/DeviceType";
import { GatewayLog } from "../entities/GatewayLog";

export const GatewayRepo = () => AppDataSource.getRepository(Gateway);
export const DeviceRepo = () => AppDataSource.getRepository(PeripheralDevice);
export const DeviceTypeRepo = () => AppDataSource.getRepository(DeviceType);
export const GatewayLogRepo = () => AppDataSource.getRepository(GatewayLog);
