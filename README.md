<<<<<<< HEAD
# Amrutam Telemedicine Backend

This is a production-grade backend for the Amrutam Telemedicine System, built with **Node.js (TypeScript)**, **PostgreSQL**, **Redis**, and **RabbitMQ**.

## Repository Structure
- `/services`: Microservices (Identity, Booking, Doctor, etc.)
- `/infra`: Terraform and Kubernetes manifests
- `/docs`: Architecture, Threat Model, Diagrams
- `/scripts`: Database init and utility scripts

## Prerequisites
- Docker & Docker Compose
- Node.js v18+ (for local dev)

## quick Start (Local with Docker)

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd amrutam-telemedicine-backend
   ```

2. **Start the Infrastructure**:
   This will start PostgreSQL, Redis, RabbitMQ, and all microservices.
   ```bash
   docker-compose up --build
   ```

### Option 2: Run Locally (Without Docker)
If you do not have Docker installed:
1. Ensure you have **PostgreSQL**, **Redis**, and **RabbitMQ** running locally.
2. Update `.env` files in each service to point to localhost.
3. Run each service individually:
   ```bash
   cd services/identity-service
   npm install && npm run dev
   # Repeat for other services in separate terminals
   ```

3. **Verify Services**:
   - **Identity Service**: `http://localhost:3001/health`
   - **Booking Service**: `http://localhost:3002/health`
   - **PostgreSQL**: Port 5432
   - **Redis**: Port 6379
   - **RabbitMQ**: Port 15672 (Management UI: user/password)

## API Endpoints (Examples)

### Identity Service
- `POST /auth/register` - { email, password, role }
- `POST /auth/login` - { email, password }

### Booking Service
- `POST /bookings` - { doctorId, slotId, patientId }
- `GET /slots?doctorId=...`

### Prescription Service
- `POST /prescriptions` - Create Prescription
- `GET /prescriptions/patient/:patientId` - Get History

### Consultation Service
- `POST /consultations/start` - Start Video Session
- `POST /consultations/end` - End Session

## Observability (Monitoring)
- **Prometheus**: `http://localhost:9090` (Metrics)
- **Grafana**: `http://localhost:3000` (Dashboards) - Login: admin/admin
- **RabbitMQ**: `http://localhost:15672` (Message Queues) - Login: user/password

## API Documentation
OpenAPI Specification is available at `docs/openapi.yaml`. You can iterate on this using Swagger Editor.

## Concurrency Handling
The Booking Service uses **PostgreSQL Row-Level Locking (`FOR UPDATE`)** to prevent double-booking. 
See `services/booking-service/src/booking.controller.ts` for the implementation.

## Deployment
1. **Infrastructure**: Go to `/infra/terraform` and run `terraform apply`.
2. **Kubernetes**: Apply manifests in `/infra/k8s` using `kubectl apply -f services.yaml`.

## Documentation
See the `/docs` directory for:
- [Architecture](./docs/architecture.md)
- [Sequence Diagrams](./docs/sequence-diagram.md)
- [Threat Model](./docs/threat-model.md)
=======
# amrutam-telemedicine-backend
>>>>>>> fa329f686dd116f1ff6df2ac572739024f4061e7
