# 🧪 Example Simulation Run

This document provides concrete examples of how to run attack simulations using our CLI and what to expect as output.

---

## Scenario 1: Wi-Fi Deauthentication Attack

This simulation tests the network's resilience against a common wireless attack that attempts to disconnect clients from an access point.

**Command:**
```bash
$ actovim simulate --attack wifi-deauth --defense WPA3 --detect AI --respond isolate
```

**Expected Output:**
```
Running Simulation: Wi-Fi Deauth Attack...

[1/5] Attack Injected: Wi-Fi Deauthentication frames sent to target client.
[2/5] Defense Triggered: WPA3 Protected Management Frames (PMF) validated handshake, preventing deauth.
[3/5] Detection: AI anomaly score = 0.92 (High). Reason: "Anomalous spike in management frames from unassociated MAC."
[4/5] Response: Device flagged for monitoring. No isolation needed as defense was effective.
[5/5] Audit Evidence Generated: Log ID #A-2026-011
```

---

## Scenario 2: LAN ARP Spoofing

This simulation tests for vulnerabilities to man-in-the-middle attacks within the local area network.

**Command:**
```bash
$ actovim simulate --attack lan-arp-spoof --defense NAC --detect AI --respond block
```

**Expected Output:**
```
Running Simulation: LAN ARP Spoofing...

[1/5] Attack Injected: Gratuitous ARP packets sent to poison ARP cache of gateway.
[2/5] Defense Triggered: Network Access Control (NAC) identified unauthorized MAC-IP binding change.
[3/5] Detection: AI anomaly score = 0.87 (High). Reason: "Multiple ARP responses without a request."
[4/5] Response: Attacking port blocked for 300s. Traffic from attacker dropped in 1.8s.
[5/5] Audit Evidence Generated: Log ID #A-2026-012
```
