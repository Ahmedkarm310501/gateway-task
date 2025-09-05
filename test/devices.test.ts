import request from "supertest";
import app from "../src/app";
import { AppDataSource } from "../src/config/data-source";
import { DeviceType } from "../src/entities/DeviceType";
import { Gateway } from "../src/entities/Gateway";
import { IsNull, Not } from "typeorm";

describe("Devices API", () => {
  let gatewayId: string;
  let deviceTypeId: number;

  beforeAll(async () => {
    const repo = AppDataSource.getRepository(DeviceType);
    let deviceType = await repo.findOne({ where: { name: "Sensor" } });
    if (!deviceType) {
      deviceType = await repo.save({ name: "Sensor" });
    }
    deviceTypeId = deviceType.id;
  });

  beforeEach(async () => {
    const gatewayRes = await request(app)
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
    await AppDataSource.getRepository(Gateway).delete({ id: Not(IsNull()) });
  });

  it("should attach a device to a gateway", async () => {
    const uniqueUid = Date.now().toString();

    const res = await request(app)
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

    const deviceRes = await request(app)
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

    const res = await request(app).delete(
      `/api/gateways/${gatewayId}/devices/${deviceId}`
    );

    expect(res.status).toBe(204);
  });
});
