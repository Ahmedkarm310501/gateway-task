import { DeviceRepo } from "../repositories";
import { NotFoundError } from "../utils/errors";

export class DeviceService {
  static async touchLastSeen(deviceId: string) {
    const repo = DeviceRepo();
    const device = await repo.findOne({ where: { id: deviceId } });
    if (!device) throw new NotFoundError("Device not found");
    device.lastSeenAt = new Date();
    await repo.save(device);
    return device;
  }
}
