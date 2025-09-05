import { Router } from "express";
import { GatewayController } from "../controllers/gateway.controller";
import { validateBody } from "../middlewares/validation.middleware";
import { CreateGatewayDto, UpdateGatewayDto } from "../dtos/gateway.dto";
import { AttachDeviceDto } from "../dtos/device.dto";

const router = Router();

router.post("/", validateBody(CreateGatewayDto), GatewayController.create);
router.get("/", GatewayController.list);
router.get("/:id", GatewayController.getOne);
router.patch("/:id", validateBody(UpdateGatewayDto), GatewayController.update);
router.delete("/:id", GatewayController.remove);

router.post(
  "/:id/devices",
  validateBody(AttachDeviceDto),
  GatewayController.attachDevice
);
router.delete("/:id/devices/:deviceId", GatewayController.removeDevice);

export default router;
