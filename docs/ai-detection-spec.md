# 🧠 AI Detection Logic Spec (Regulator-Safe)

## Overview
The AI detection logic is designed for auditability, governance, and false-positive control. It correlates multiple signals to provide high-fidelity alerts with explainable reasoning, making it suitable for regulated environments.

---

## 🔍 Feature Taxonomy
The AI model ingests a variety of data sources to build a comprehensive view of network activity:

- **Network Telemetry**: Packet headers, flow data (NetFlow/IPFIX), protocol usage, and DNS queries.
- **User Behavior Analytics**: Login patterns, resource access times, and typical command sequences.
- **Threat Intelligence Signals**: IoCs from public and private feeds (malicious IPs, domains, file hashes).
- **Endpoint Events**: Process creation, file modifications, and registry changes from EDR agents.
- **Cloud Configuration Drift**: Changes in IAM policies, security group rules, and storage bucket permissions.

---

## 🧪 Training Signals
The model is trained on a combination of real and synthetic data to ensure robustness:

- **Labeled Attack Simulations**: Outputs from internal simulation runs (e.g., SimuGuard scenarios).
- **Red Team Exercise Outputs**: Data from manual penetration testing and adversarial emulation exercises.
- **Synthetic Benign Sessions**: Generated user and network traffic that mimics normal activity to help the model learn baselines.
- **Threat Intel Feeds**: Historical and real-time data from threat intelligence platforms.

---

## ⚙️ Threshold Governance
Alerting thresholds are carefully managed and justified to balance sensitivity with precision.

| Metric          | Threshold Logic | Justification                               |
|-----------------|-----------------|---------------------------------------------|
| Dwell Time      | > 3s            | Aligns with MITRE ATT&CK benchmarks for initial access persistence. |
| Packet Entropy  | > 0.85          | High entropy often indicates encrypted or obfuscated payloads. |
| API Call Rate   | > 5x baseline   | A sudden spike in API calls can be an indicator of abuse or data exfiltration. |
| ARP Conflict    | > 2/sec         | Frequent ARP conflicts are a strong indicator of an ARP spoofing attempt. |

---

## ❗ False-Positive Control
Several mechanisms are in place to minimize false positives:

- **Multi-signal Correlation**: An alert is only triggered if multiple, independent signals corroborate a potential threat.
- **Adaptive Learning with Feedback Loop**: Analysts can label alerts as true or false positives, which feeds back into the model for continuous retraining.
- **Human Override + Retraining**: A "safe mode" allows human analysts to override automated responses and flag events for model review.

---

## 🔒 Auditability Hooks
To ensure transparency and compliance, the AI system includes several auditability features:

- **Immutable Event Logging**: All input data, model decisions, and generated alerts are logged to a write-once, read-many (WORM) store.
- **Model Versioning**: Every version of the trained model is stored and version-controlled, allowing for retrospective analysis.
- **Decision Explainability**: Each alert includes a "reasoning" field explaining which features and rules contributed to the decision.
- **Evidence Package Generation**: For each confirmed incident, the system can automatically package all relevant logs, model outputs, and response actions into a single file for auditors.
