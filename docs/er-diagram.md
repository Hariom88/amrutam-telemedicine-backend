# Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS {
        UUID id PK
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR role "PATIENT|DOCTOR|ADMIN"
        BOOLEAN is_mfa_enabled
        TIMESTAMP created_at
    }

    DOCTOR_PROFILES {
        UUID doctor_id PK, FK
        VARCHAR specialization
        FLOAT consultation_fee
        JSONB availability_schedule
        BOOLEAN is_verified
    }

    PATIENT_PROFILES {
        UUID patient_id PK, FK
        DATE date_of_birth
        VARCHAR gender
        TEXT medical_history_summary
    }

    AVAILABILITY_SLOTS {
        UUID id PK
        UUID doctor_id FK
        TIMESTAMP start_time
        TIMESTAMP end_time
        BOOLEAN is_booked
        TIMESTAMP locked_until
    }

    BOOKINGS {
        UUID id PK
        UUID patient_id FK
        UUID doctor_id FK
        UUID slot_id FK
        VARCHAR status "PENDING|CONFIRMED|CANCELLED|COMPLETED"
        TIMESTAMP created_at
        DECIMAL amount_paid
    }

    CONSULTATIONS {
        UUID id PK
        UUID booking_id FK
        TEXT subjective_notes
        TEXT objective_notes
        TEXT assessment
        TEXT plan
        TIMESTAMP started_at
        TIMESTAMP ended_at
    }

    PRESCRIPTIONS {
        UUID id PK
        UUID consultation_id FK
        JSONB medicines "Array of {name, dosage, frequency}"
        TEXT instructions
        TIMESTAMP issued_at
    }

    AUDIT_LOGS {
        UUID id PK
        UUID actor_id
        VARCHAR action
        VARCHAR resource
        JSONB metadata
        TIMESTAMP created_at
    }

    USERS ||--o| DOCTOR_PROFILES : "has"
    USERS ||--o| PATIENT_PROFILES : "has"
    DOCTOR_PROFILES ||--o{ AVAILABILITY_SLOTS : "manages"
    AVAILABILITY_SLOTS ||--o| BOOKINGS : "reserved_for"
    PATIENT_PROFILES ||--o{ BOOKINGS : "makes"
    BOOKINGS ||--o| CONSULTATIONS : "generates"
    CONSULTATIONS ||--o{ PRESCRIPTIONS : "includes"
```
