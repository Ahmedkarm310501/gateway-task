"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../src/config/data-source");
beforeAll(async () => {
    if (!data_source_1.AppDataSource.isInitialized) {
        await data_source_1.AppDataSource.initialize();
    }
});
afterAll(async () => {
    if (data_source_1.AppDataSource.isInitialized) {
        await data_source_1.AppDataSource.destroy();
    }
});
