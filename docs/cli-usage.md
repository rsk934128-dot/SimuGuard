# ⚙️ CLI / API Usage

## CLI Usage
The command-line interface provides a simple way to initiate simulation scenarios.

```bash
# Run a predefined scenario and generate an audit trail
$ actovim run --scenario lan-arp-spoof --audit
```

```bash
# Simulate a specific attack with custom parameters
$ actovim simulate --attack wifi-deauth --defense WPA3 --detect AI --respond isolate
```

## API Usage
The API allows for programmatic integration and automation of simulation runs.

**Endpoint**: `POST /simulate`

**Request Body**:
```json
{
  "attack": "lan-arp-spoof",
  "defense": "NAC",
  "detect": "AI",
  "respond": "block"
}
```

**Success Response (200 OK)**:
```json
{
  "simulationId": "sim-a7b3c1d9",
  "status": "COMPLETED",
  "outcome": "Traffic from spoofed device blocked in 1.8s.",
  "anomalyScore": 0.87,
  "auditLogId": "A-2026-012"
}
```

## Notes
- All commands and API calls automatically generate auditable evidence.
- API responses include a risk score and a traceable evidence trail ID.
- The `actovim` CLI is a conceptual tool represented by the application's UI.
