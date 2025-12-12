# Observability Setup

## Metrics (Prometheus)
Key metrics to track:
- `http_request_duration_seconds`: Histogram of request latencies.
- `http_requests_total`: Counter for request throughput (status codes).
- `active_consultations`: Gauge for current active video calls.
- `db_connection_pool_usage`: Saturation of DB pool.

## Logging (ELK/Loki)
Structured JSON logs required:
```json
{
  "level": "info",
  "timestamp": "2025-12-10T12:00:00Z",
  "service": "booking-service",
  "trace_id": "abc-123-xyz",
  "message": "Booking confirmed",
  "booking_id": "b-999",
  "user_id": "u-111"
}
```

## Tracing (Jaeger/OpenTelemetry)
- **Correlation ID**: Passed in headers (`X-Trace-Id`) across all microservices.
- **Components**: trace DB queries, external API calls, and message queue publishing.

## Dashboard Panels (Grafana)
1. **API Health**: Error Rate %, Latency p95/p99.
2. **Business Metrics**: Bookings per hour, Total Revenue, Active Doctors.
3. **System**: CPU/Memory usage per pod, Redis Hit Rate.
