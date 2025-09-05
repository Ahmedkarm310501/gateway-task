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
const Gateway_1 = require("../src/entities/Gateway");
const typeorm_1 = require("typeorm");
const uuid_1 = require("uuid");
describe("Gateways API", () => {
  afterEach(async () => {
    await data_source_1.AppDataSource.getRepository(Gateway_1.Gateway).delete({
      id: (0, typeorm_1.Not)((0, typeorm_1.IsNull)()),
    });
  });
  it("should create a gateway", async () => {
    const res = await (0, supertest_1.default)(app_1.default)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${(0, uuid_1.v4)()}`,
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
    const res = await (0, supertest_1.default)(app_1.default)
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
    const createRes = await (0, supertest_1.default)(app_1.default)
      .post("/api/gateways")
      .send({
        serialNumber: `SN-${(0, uuid_1.v4)()}`,
        name: "List Gateway",
        ipv4Address: `192.168.1.${Math.floor(Math.random() * 200 + 50)}`,
        status: "active",
        location: "Lab",
      })
      .expect(201);
    console.log(createRes);
    expect(createRes.body.success).toBe(true);
    expect(createRes.body.data).toHaveProperty("id");
    const res = await (0, supertest_1.default)(app_1.default)
      .get("/api/gateways")
      .expect(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
