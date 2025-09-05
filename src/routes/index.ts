import { Router } from "express";
import gatewayRoutes from "./gateway.routes";

const router = Router();

router.use("/gateways", gatewayRoutes);

export default router;
