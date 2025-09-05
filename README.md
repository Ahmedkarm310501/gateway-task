# Gateway Management API

This project provides a REST API for managing Gateways and their Peripheral Devices.

---

## Demo Video

You can watch a demonstration of the Gateway Management API in action:

[![Demo Video](https://img.youtube.com/vi/VIDEO_ID/0.jpg)](demo-video/demo.mp4)

> **Note:** If the video does not play in your browser, download and open `demo-video/demo.mp4` locally.

## Installation & Setup (Docker Only)

1. **Clone the repository**
```bash
git clone https://github.com/Ahmedkarm310501/gateway-task.git
cd gateway-task
````

2. **Copy environment variables**

```bash
cp .env.example .env
```

* Update `.env` with any necessary values (like database credentials).

3. **Start the application using Docker**

```bash
docker compose up --build
```

* Docker will automatically:

  * Initialize PostgreSQL database
  * Run migrations

* The API will be accessible at `http://localhost:3000/api`.

---

## Seeding Starter Data

If you want to populate the database with starter (seeded) data, run:

```bash
docker compose exec api npm run seed
```

This will insert sample gateways and devices for testing and development.

## Example Endpoints & Test Data (Postman)

### Create a Gateway

**POST** `/api/gateways`
**Body:**

```json
{
  "serialNumber": "SN-003",
  "name": "Beta Gateway",
  "ipv4Address": "192.168.1.3",
  "status": "active",
  "location": "HQ"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Gateway created successfully",
  "data": {
    "id": "c97d20ab-3cc7-49b6-9f4d-339739e6d8cf",
    "serialNumber": "SN-003",
    "name": "Beta Gateway",
    "ipv4Address": "192.168.1.3",
    "status": "active",
    "location": "HQ",
    "devices": [],
    "createdAt": "2025-09-05T16:47:31.032Z",
    "updatedAt": "2025-09-05T16:47:31.032Z"
  }
}
```

### Update a Gateway

**PATCH** `/api/gateways/{gatewayId}`
**Body:**

```json
{
  "name": "Alpha Gateway"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Gateway updated successfully",
  "data": {
    "id": "c97d20ab-3cc7-49b6-9f4d-339739e6d8cf",
    "serialNumber": "SN-003",
    "name": "Alpha Gateway",
    "ipv4Address": "192.168.1.3",
    "status": "active",
    "location": "HQ",
    "devices": [],
    "createdAt": "2025-09-05T16:47:31.032Z",
    "updatedAt": "2025-09-05T16:48:55.887Z"
  }
}
```

### List All Gateways

**GET** `/api/gateways`
**Response:**

```json
{
  "success": true,
  "message": "Gateways retrieved successfully",
  "data": [ /* Array of gateways with devices */ ]
}
```

### Get Gateway by ID

**GET** `/api/gateways/{gatewayId}`
**Response:**

```json
{
  "success": true,
  "message": "Gateway retrieved successfully",
  "data": { /* Gateway details with devices */ }
}
```

### Delete a Gateway

**DELETE** `/api/gateways/{gatewayId}`

* Returns status `204 No Content`.

### Attach Device to Gateway

**POST** `/api/gateways/{gatewayId}/devices`
**Body:**

```json
{
  "uid": "10000",
  "vendor": "Acme Corp",
  "status": "online",
  "deviceTypeId": 7
}
```

**Response:**

```json
{
  "success": true,
  "message": "Device attached successfully",
  "data": { /* Gateway with updated devices array */ }
}
```

### Remove Device from Gateway

**DELETE** `/api/gateways/{gatewayId}/devices/{deviceId}`

* Returns status `204 No Content`.

---

> **Note:** Replace `{gatewayId}` and `{deviceId}` with actual IDs from previous responses when testing with Postman.

