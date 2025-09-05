"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialSchema1757081522807 = void 0;
class InitialSchema1757081522807 {
    constructor() {
        this.name = "InitialSchema1757081522807";
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TYPE gateway_status AS ENUM ('active','inactive','decommissioned')`);
        await queryRunner.query(`CREATE TYPE device_status AS ENUM ('online','offline','maintenance')`);
        await queryRunner.query(`
      CREATE TABLE device_types (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        description TEXT
      );
    `);
        await queryRunner.query(`
      CREATE TABLE gateways (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        serial_number VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        ipv4_address VARCHAR(255) UNIQUE NOT NULL,
        status gateway_status NOT NULL DEFAULT 'active',
        location VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);
        await queryRunner.query(`
      CREATE TABLE peripheral_devices (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        uid BIGINT UNIQUE NOT NULL,
        vendor VARCHAR(255) NOT NULL,
        status device_status NOT NULL DEFAULT 'offline',
        last_seen_at TIMESTAMPTZ,
        gateway_id UUID REFERENCES gateways(id) ON DELETE SET NULL,
        device_type_id INT REFERENCES device_types(id) ON DELETE SET NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);
        await queryRunner.query(`
      CREATE TABLE gateway_logs (
        id BIGSERIAL PRIMARY KEY,
        gateway_id UUID REFERENCES gateways(id) ON DELETE SET NULL,
        action VARCHAR(255) NOT NULL,
        details JSONB,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);
        await queryRunner.query(`CREATE INDEX idx_gateways_ipv4 ON gateways(ipv4_address)`);
        await queryRunner.query(`CREATE INDEX idx_devices_uid ON peripheral_devices(uid)`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS gateway_logs`);
        await queryRunner.query(`DROP TABLE IF EXISTS peripheral_devices`);
        await queryRunner.query(`DROP TABLE IF EXISTS gateways`);
        await queryRunner.query(`DROP TABLE IF EXISTS device_types`);
        await queryRunner.query(`DROP TYPE IF EXISTS device_status`);
        await queryRunner.query(`DROP TYPE IF EXISTS gateway_status`);
    }
}
exports.InitialSchema1757081522807 = InitialSchema1757081522807;
