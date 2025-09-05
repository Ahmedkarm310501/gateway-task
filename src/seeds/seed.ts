import "reflect-metadata";
import { AppDataSource } from "../config/data-source";
import { DeviceType } from "../entities/DeviceType";
import { Gateway } from "../entities/Gateway";
import { PeripheralDevice } from "../entities/PeripheralDevice";
import { IsNull, Not } from "typeorm";

async function seed() {
  await AppDataSource.initialize();
  console.log("Database connected ✅");

  const deviceTypeRepo = AppDataSource.getRepository(DeviceType);
  const gatewayRepo = AppDataSource.getRepository(Gateway);
  const deviceRepo = AppDataSource.getRepository(PeripheralDevice);

  // Clean existing data
  await deviceRepo.delete({ id: Not(IsNull()) });
  await gatewayRepo.delete({ id: Not(IsNull()) });
  await deviceTypeRepo.delete({ id: Not(IsNull()) });

  // Insert Device Types
  const types = deviceTypeRepo.create([
    { name: "sensor", description: "Collects measurements" },
    { name: "actuator", description: "Executes actions" },
    { name: "controller", description: "Supervises devices" },
    { name: "camera", description: "Captures images or video" },
    { name: "thermostat", description: "Controls temperature" },
  ]);
  await deviceTypeRepo.save(types);

  // Insert Gateways
  const gateways = gatewayRepo.create([
    {
      serialNumber: "SN-001",
      name: "Main Gateway",
      ipv4Address: "192.168.1.1",
      status: "active",
      location: "HQ Data Center",
    },
    {
      serialNumber: "SN-002",
      name: "Backup Gateway",
      ipv4Address: "192.168.1.2",
      status: "inactive",
      location: "Remote Site",
    },
    {
      serialNumber: "SN-003",
      name: "Factory Gateway",
      ipv4Address: "10.0.0.1",
      status: "active",
      location: "Factory Floor",
    },
    {
      serialNumber: "SN-004",
      name: "Warehouse Gateway",
      ipv4Address: "10.0.1.1",
      status: "decommissioned",
      location: "Warehouse",
    },
  ]);
  await gatewayRepo.save(gateways);

  // Insert Devices
  const devices = deviceRepo.create([
    {
      uid: "1001",
      vendor: "Acme Sensors",
      status: "online",
      deviceType: types[0],
      gateway: gateways[0],
    },
    {
      uid: "1002",
      vendor: "Acme Actuators",
      status: "maintenance",
      deviceType: types[1],
      gateway: gateways[0],
    },
    {
      uid: "1003",
      vendor: "Control Inc.",
      status: "offline",
      deviceType: types[2],
      gateway: gateways[1],
    },
    {
      uid: "1004",
      vendor: "CamTech",
      status: "online",
      deviceType: types[3],
      gateway: gateways[2],
    },
    {
      uid: "1005",
      vendor: "ThermoCorp",
      status: "offline",
      deviceType: types[4],
      gateway: gateways[2],
    },
    {
      uid: "1006",
      vendor: "Acme Sensors",
      status: "online",
      deviceType: types[0],
      gateway: gateways[3],
    },
    {
      uid: "1007",
      vendor: "CamTech",
      status: "maintenance",
      deviceType: types[3],
      gateway: gateways[3],
    },
  ]);
  await deviceRepo.save(devices);

  console.log("✅ Seeding complete!");
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
