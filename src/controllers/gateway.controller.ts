import { Request, Response } from "express";
import { CreateGatewayDto, UpdateGatewayDto } from "../dtos/gateway.dto";
import { AttachDeviceDto } from "../dtos/device.dto";
import { GatewayService } from "../services/gateway.service";
import { success } from "../utils/response";

export class GatewayController {
  static async create(req: Request, res: Response) {
    const dto = req.body as CreateGatewayDto;
    const data = await GatewayService.createGateway(dto);
    return success(res, data, "Gateway created successfully", 201);
  }

  static async list(req: Request, res: Response) {
    const data = await GatewayService.getAllGateways();
    return success(res, data, "Gateways retrieved successfully");
  }

  static async getOne(req: Request, res: Response) {
    const data = await GatewayService.getGatewayById(req.params.id);
    return success(res, data, "Gateway retrieved successfully");
  }

  static async update(req: Request, res: Response) {
    const dto = req.body as UpdateGatewayDto;
    const data = await GatewayService.updateGateway(req.params.id, dto);
    return success(res, data, "Gateway updated successfully");
  }

  static async remove(req: Request, res: Response) {
    await GatewayService.deleteGateway(req.params.id);
    return success(res, null, "Gateway deleted successfully", 204);
  }

  static async attachDevice(req: Request, res: Response) {
    const dto = req.body as AttachDeviceDto;
    const data = await GatewayService.attachDevice(req.params.id, dto);
    return success(res, data, "Device attached successfully", 201);
  }

  static async removeDevice(req: Request, res: Response) {
    await GatewayService.removeDevice(req.params.id, req.params.deviceId);
    return success(res, null, "Device removed successfully", 204);
  }
}
