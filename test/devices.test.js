"use strict";
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const data_source_1 = require("../src/config/data-source");
const DeviceType_1 = require("../src/entities/DeviceType");
const Gateway_1 = require("../src/entities/Gateway");
const typeorm_1 = require("typeorm");
describe("Devices API", () => {
  let gatewayId;
  let deviceTypeId;
  beforeAll(async () => {
    const repo = data_source_1.AppDataSource.getRepository(
      DeviceType_1.DeviceType
    );
    let deviceType = await repo.findOne({ where: { name: "Sensor" } });
    if (!deviceType) {
      deviceType = await repo.save({ name: "Sensor" });
    }
    deviceTypeId = deviceType.id;
  });
  beforeEach(async () => {
    const gatewayRes = await (0, supertest_1.default)(app_1.default)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${Date.now()}`,
        name: "Device Gateway",
        ipv4Address: "192.168.1.200",
        status: "active",
        location: "HQ",
      });
    gatewayId = gatewayRes.body.data.id;
  });
  afterEach(async () => {
    await data_source_1.AppDataSource.getRepository(Gateway_1.Gateway).delete({
      id: (0, typeorm_1.Not)((0, typeorm_1.IsNull)()),
    });
  });
  it("should attach a device to a gateway", async () => {
    const uniqueUid = Date.now().toString();
    const res = await (0, supertest_1.default)(app_1.default)
      .post(`/api/gateways/${gatewayId}/devices`)
      .send({
        uid: uniqueUid,
        vendor: "Acme",
        status: "online",
        deviceTypeId,
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty("id");
    expect(res.body.data.id).toBe(gatewayId);
  });
  it("should remove a device from a gateway", async () => {
    const uid = (Date.now() + 1).toString();
    const deviceRes = await (0, supertest_1.default)(app_1.default)
      .post(`/api/gateways/${gatewayId}/devices`)
      .send({
        uid,
        vendor: "Acme",
        status: "online",
        deviceTypeId,
      });
    console.dir(deviceRes.body, { depth: null });
    expect(deviceRes.status).toBe(201);
    const deviceId = deviceRes.body.data.devices[0].id;
    const res = await (0, supertest_1.default)(app_1.default).delete(
      `/api/gateways/${gatewayId}/devices/${deviceId}`
    );
    expect(res.status).toBe(204);
  });
});
