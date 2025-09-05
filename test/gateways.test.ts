import request from "supertest";
import app from "../src/app";
import { AppDataSource } from "../src/config/data-source";
import { Gateway } from "../src/entities/Gateway";
import { IsNull, Not } from "typeorm";
import { v4 as uuid } from "uuid";

describe("Gateways API", () => {
  afterEach(async () => {
    await AppDataSource.getRepository(Gateway).delete({ id: Not(IsNull()) });
  });

  it("should create a gateway", async () => {
    const res = await request(app)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${uuid()}`,
        name: "Test Gateway",
        ipv4Address: `192.168.1.${Math.floor(Math.random() * 200 + 1)}`,
        status: "active",
        location: "Lab",
      })
      .expect(201);

    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty("id");
    expect(res.body.data.serialNumber).toMatch(/SN-/);
  });

  it("should fail validation for invalid IP", async () => {
    const res = await request(app)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${Date.now()}`,
        name: "Invalid Gateway",
        ipv4Address: "not-an-ip",
        status: "active",
        location: "Lab",
      })
      .expect(400);

    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
    expect(res.body.error.message).toMatch(/Validation failed/i);
  });

  it("should fetch gateways list", async () => {
    const createRes = await request(app)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${uuid()}`,
        name: "List Gateway",
        ipv4Address: `192.168.1.${Math.floor(Math.random() * 200 + 50)}`,
        status: "active",
        location: "Lab",
      })
      .expect(201);

    console.log(createRes);

    expect(createRes.body.success).toBe(true);
    expect(createRes.body.data).toHaveProperty("id");

    const res = await request(app).get("/api/gateways").expect(200);

    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
