# Amrutam Telemedicine System - Architecture Document

## 1. Executive Summary
Amrutam Telemedicine System is a scalable, secure, and compliant platform designed to handle 100k daily consultations. It facilitates doctor-patient interactions, appointment booking, prescription management, and detailed analytics.

## 2. System Architecture
The system uses a **Microservices Architecture** to ensure modularity, scalability, and fault tolerance.

### Core Services
1.  **Identity Service**: Handles Authentication (OAuth2, JWT), MFA, and RBAC (Patient, Doctor, Admin).
2.  **Doctor Service**: Manages doctor profiles, specialization, and availability slots.
3.  **Booking Service**: Manages appointment scheduling with strict concurrency control and idempotency.
4.  **Consultation Service**: Handles the lifecycle of a consultation (video link generation, notes).
5.  **Prescription Service**: Manages digital prescriptions and pharmacy integration.
6.  **Audit Service**: Asynchronously logs all critical actions for compliance (HIPAA/GDPR).
7.  **Analytics Service**: Aggregates data for admin dashboards.

### Infrastructure Components
-   **API Gateway**: Nginx/Ingress Controller for routing, rate limiting, and SSL termination.
-   **Load Balancer**: Distributes traffic across service replicas.
-   **Message Queue**: RabbitMQ (or Kafka) for asynchronous communication (e.g., Audit logs, Notifications).
-   **Cache**: Redis for caching user sessions, doctor availability, and frequent queries.
-   **Database**: PostgreSQL with partitioning for high-volume data (Bookings, Audit Logs).
-   **Observability**: Prometheus (Metrics), Grafana (Dashboard), Jaeger (Distributed Tracing).

## 3. High-Level Architecture Diagram
(See `sequence-diagram.md` and `dataflow.md` for visual representations)

## 4. Technology Stack
-   **Backend**: Node.js (TypeScript)
-   **Database**: PostgreSQL
-   **Caching**: Redis
-   **Messaging**: RabbitMQ
-   **Containerization**: Docker
-   **Orchestration**: Kubernetes
-   **IaC**: Terraform
-   **CI/CD**: GitHub Actions

## 5. Scalability & Performance
-   **Horizontal Scaling**: All services are stateless and can be scaled horizontally via K8s HPA.
-   **Database Read Replicas**: Read-heavy operations (Doctor search) use read replicas.
-   **Caching Strategy**: Redis caches doctor slots (TTL 5 mins) and User Metadata (TTL 30 mins).

## 6. Resilience
-   **Circuit Breakers**: Implemented for inter-service calls.
-   **Retry & Backoff**: Exponential backoff for failed async jobs.
-   **Saga Pattern**: Used for distributed transactions (e.g., Booking: Reserve Slot -> Payment -> Confirm).

## 7. Security
-   See `security-checklist.md` and `threat-model.md`.
