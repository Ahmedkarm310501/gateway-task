import { In } from "typeorm";
import {
  DeviceRepo,
  DeviceTypeRepo,
  GatewayLogRepo,
  GatewayRepo,
} from "../repositories";
import { CreateGatewayDto, UpdateGatewayDto } from "../dtos/gateway.dto";
import { AttachDeviceDto } from "../dtos/device.dto";
import { BadRequestError, ConflictError, NotFoundError } from "../utils/errors";

export class GatewayService {
  static async createGateway(dto: CreateGatewayDto) {
    const repo = GatewayRepo();

    const existingSN = await repo.findOne({
      where: { serialNumber: dto.serialNumber },
    });
    if (existingSN) throw new ConflictError("serialNumber already exists");

    const existingIP = await repo.findOne({
      where: { ipv4Address: dto.ipv4Address },
    });
    if (existingIP) throw new ConflictError("ipv4Address already exists");

    const gateway = repo.create(dto);
    await repo.save(gateway);

    await GatewayLogRepo().save({
      gateway,
      action: "CREATED",
      details: { gatewayId: gateway.id },
    });
    return this.getGatewayById(gateway.id);
  }

  static async getAllGateways() {
    return GatewayRepo().find({ relations: ["devices", "devices.deviceType"] });
  }

  static async getGatewayById(id: string) {
    const gw = await GatewayRepo().findOne({
      where: { id },
      relations: ["devices", "devices.deviceType"],
    });
    if (!gw) throw new NotFoundError("Gateway not found");
    return gw;
  }

  static async updateGateway(id: string, dto: UpdateGatewayDto) {
    const repo = GatewayRepo();
    const gw = await repo.findOne({ where: { id } });
    if (!gw) throw new NotFoundError("Gateway not found");

    // Prevent serialNumber changes
    if ((dto as any).serialNumber)
      throw new BadRequestError("serialNumber is immutable");

    if (dto.ipv4Address && dto.ipv4Address !== gw.ipv4Address) {
      const exists = await repo.findOne({
        where: { ipv4Address: dto.ipv4Address },
      });
      if (exists) throw new ConflictError("ipv4Address already exists");
    }

    Object.assign(gw, dto);
    await repo.save(gw);

    await GatewayLogRepo().save({
      gateway: gw,
      action: "UPDATED",
      details: dto,
    });
    return this.getGatewayById(gw.id);
  }

  static async deleteGateway(id: string) {
    const repo = GatewayRepo();
    const gw = await repo.findOne({ where: { id }, relations: ["devices"] });
    if (!gw) throw new NotFoundError("Gateway not found");

    await GatewayLogRepo().save({
      action: "DELETED",
      details: { gatewayId: id },
      gateway: { id },
    });
    await repo.remove(gw);
  }

  static async attachDevice(gatewayId: string, dto: AttachDeviceDto) {
    const repo = GatewayRepo();
    const dRepo = DeviceRepo();
    const tRepo = DeviceTypeRepo();

    const gw = await repo.findOne({
      where: { id: gatewayId },
      relations: ["devices"],
    });
    if (!gw) throw new NotFoundError("Gateway not found");

    if (gw.devices.length >= 10)
      throw new BadRequestError("Gateway already has 10 devices");

    const existingUID = await dRepo.findOne({ where: { uid: dto.uid } });
    if (existingUID)
      throw new ConflictError("Device uid must be globally unique");

    let deviceType = undefined;
    if (dto.deviceTypeId) {
      deviceType = await tRepo.findOne({ where: { id: dto.deviceTypeId } });
      if (!deviceType) throw new NotFoundError("DeviceType not found");
    }

    const device = dRepo.create({ ...dto, deviceType, gateway: gw });
    await dRepo.save(device);

    await GatewayLogRepo().save({
      gateway: gw,
      action: "DEVICE_ATTACHED",
      details: { deviceId: device.id, uid: device.uid },
    });

    return repo.findOne({
      where: { id: gatewayId },
      relations: ["devices", "devices.deviceType"],
    });
  }

  static async removeDevice(gatewayId: string, deviceId: string) {
    const dRepo = DeviceRepo();
    const device = await dRepo.findOne({
      where: { id: deviceId },
      relations: ["gateway"],
    });
    if (!device) throw new NotFoundError("Device not found");
    if (!device.gateway || device.gateway.id !== gatewayId)
      throw new BadRequestError("Device does not belong to gateway");

    device.gateway = null;
    await dRepo.save(device);

    await GatewayLogRepo().save({
      gateway: { id: gatewayId } as any,
      action: "DEVICE_REMOVED",
      details: { deviceId },
    });
  }
}
