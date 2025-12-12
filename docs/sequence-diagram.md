# Sequence Diagram: Booking Flow

```mermaid
sequenceDiagram
    participant P as Patient
    participant API as API Gateway
    participant BS as Booking Service
    participant DS as Doctor Service
    participant DB as Database
    participant PG as Payment Gateway
    participant AS as Audit Service

    P->>API: POST /bookings (doctorId, slotId)
    API->>BS: Forward Request
    BS->>DS: Check Slot Availability(slotId)
    DS->>DB: Query Slot with FOR UPDATE SKIP LOCKED
    DB-->>DS: Slot Available / Locked
    
    alt Slot is Available
        DS->>DB: Lock Slot (temp hold 10 mins)
        DS-->>BS: Slot Reserved
        BS-->>P: Return PaymentIntent
        
        P->>PG: Complete Payment
        PG-->>BS: Webhook: Payment Success
        
        BS->>DS: Confirm Slot Booking
        DS->>DB: Update Slot Status = BOOKED
        BS->>DB: Create Booking Record
        BS->>AS: Emit "BookingConfirmed" Event
        BS-->>P: Booking Confirmed Notification
    else Slot Locked/Taken
        DS-->>BS: Slot Unavailable
        BS-->>P: Error: Slot no longer available
    end
```
