# ⚙️ CLI / API Quick Reference

This is a quick-start guide for developers. For full details, see the main documentation.

## CLI
```bash
# Run a full scenario with audit logging
$ actovim run --scenario lan-arp-spoof --audit

# Run a single simulation step
$ actovim simulate --attack wifi-deauth
```

## API
```
POST /simulate
Content-Type: application/json

{
  "attack": "lan-arp-spoof",
  "defense": "NAC",
  "detect": "AI",
  "respond": "block"
}
```
