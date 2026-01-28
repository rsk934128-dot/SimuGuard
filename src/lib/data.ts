import { z } from 'zod';

export const attackScenarioSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  defense: z.string(),
  response: z.string(),
});
export type AttackScenario = z.infer<typeof attackScenarioSchema>;

export const attackScenarios: AttackScenario[] = [
  {
    id: 'wifi-deauth',
    name: 'Wi-Fi Deauthentication',
    description: 'A denial-of-service attack that disconnects users from a Wi-Fi network.',
    defense: 'WPA3 handshake validation',
    response: 'Isolate device',
  },
  {
    id: 'lan-arp-spoof',
    name: 'LAN ARP Spoofing',
    description: 'A man-in-the-middle attack that intercepts traffic on a local area network.',
    defense: 'NAC enforcement',
    response: 'Block traffic',
  },
  {
    id: 'dns-tunneling',
    name: 'DNS Tunneling',
    description: 'Exfiltrating data through DNS queries, bypassing most firewalls.',
    defense: 'DNS query analysis',
    response: 'Block malicious domain',
  },
  {
    id: 'phishing-email',
    name: 'Phishing Email Campaign',
    description: 'An attempt to acquire sensitive information by masquerading as a trustworthy entity.',
    defense: 'Email filtering & user training',
    response: 'Quarantine emails & alert SOC',
  },
  {
    id: 'cloud-takeover',
    name: 'Cloud Instance Takeover',
    description: 'An attacker gains control of a cloud compute instance through stolen credentials or vulnerabilities.',
    defense: 'MFA on cloud consoles, IAM principal monitoring',
    response: 'Revoke credentials & snapshot instance',
  },
  {
    id: 'supply-chain-injection',
    name: 'Supply Chain Injection',
    description: 'Malicious code is inserted into a trusted software package or dependency.',
    defense: 'Software bill of materials (SBOM) analysis',
    response: 'Isolate affected systems & patch',
  },
];

export const governanceMatrixSchema = z.object({
  layer: z.string(),
  policyObjective: z.string(),
  controlMechanism: z.string(),
  auditEvidence: z.string(),
});
export type GovernanceMatrixRow = z.infer<typeof governanceMatrixSchema>;

export const governanceMatrix: GovernanceMatrixRow[] = [
    { 
        layer: 'Attack', 
        policyObjective: 'Threat intel policy', 
        controlMechanism: 'Attack surface modeling', 
        auditEvidence: 'Attack log snapshots' 
    },
    { 
        layer: 'Network', 
        policyObjective: 'Segmentation policy', 
        controlMechanism: 'VLAN, ACLs, NAC', 
        auditEvidence: 'Traffic records' 
    },
    { 
        layer: 'Defense', 
        policyObjective: 'Security policy', 
        controlMechanism: 'Firewalls, EDR, WAF', 
        auditEvidence: 'Control state reports' 
    },
    { 
        layer: 'Detection', 
        policyObjective: 'Detection policy', 
        controlMechanism: 'IDS, ML-based detection', 
        auditEvidence: 'Alert trace, drift logs' 
    },
    { 
        layer: 'Response', 
        policyObjective: 'Incident policy', 
        controlMechanism: 'Playbooks, automation', 
        auditEvidence: 'MTTR reports' 
    },
    { 
        layer: 'Audit', 
        policyObjective: 'Audit policy', 
        controlMechanism: 'Evidence collection', 
        auditEvidence: 'Immutable logs' 
    },
];

export const auditLogSchema = z.object({
  id: z.string(),
  attackType: z.string(),
  date: z.string(),
  status: z.enum(['Completed', 'Failed', 'In Progress']),
  anomalyScore: z.number(),
  outcome: z.string(),
});
export type AuditLog = z.infer<typeof auditLogSchema>;

export const auditLogs: AuditLog[] = [
  { 
    id: 'sim-a7b3c1d9', 
    attackType: 'LAN ARP Spoofing', 
    date: '2026-01-24 14:30', 
    status: 'Completed', 
    anomalyScore: 0.87, 
    outcome: 'Traffic blocked in 1.8s' 
  },
  { 
    id: 'sim-b8e4d2a0', 
    attackType: 'Wi-Fi Deauthentication', 
    date: '2026-01-23 11:05', 
    status: 'Completed', 
    anomalyScore: 0.92, 
    outcome: 'Device isolated in 2.3s' 
  },
  { 
    id: 'sim-c9f5e3b1', 
    attackType: 'DNS Tunneling', 
    date: '2026-01-22 09:15', 
    status: 'Failed', 
    anomalyScore: 0.55, 
    outcome: 'Detection failed, data exfiltrated' 
  },
  { 
    id: 'sim-d0g6f4c2', 
    attackType: 'Phishing Email Campaign', 
    date: '2026-01-21 16:45', 
    status: 'Completed', 
    anomalyScore: 0.78, 
    outcome: 'Malicious emails quarantined' 
  },
];

export const marketplaceScenarioSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  author: z.string(),
  price: z.string(),
  icon: z.string(),
});
export type MarketplaceScenario = z.infer<typeof marketplaceScenarioSchema>;

export const marketplaceScenarios: MarketplaceScenario[] = [
  {
    id: 'zero-day-exploit',
    name: 'Zero-Day RCE Exploit',
    description: 'A sophisticated simulation of a remote code execution attack exploiting an unknown vulnerability in common enterprise software.',
    author: 'CrypT0_Knight',
    price: '$999',
    icon: 'AlertTriangle',
  },
  {
    id: 'insider-threat',
    name: 'Insider Data Exfiltration',
    description: 'An authorized user exfiltrates sensitive customer data over an encrypted channel, bypassing DLP solutions.',
    author: 'ShadowSec',
    price: '$499',
    icon: 'UserX',
  },
  {
    id: 'sql-injection',
    name: 'Advanced SQL Injection',
    description: 'Evades WAFs to gain unauthorized access to the backend database and escalate privileges on the host server.',
    author: 'DataReapers',
    price: '$299',
    icon: 'DatabaseZap',
  },
  {
    id: 'bgp-hijack',
    name: 'BGP Hijacking',
    description: 'A network-level attack that maliciously reroutes internet traffic, leading to widespread outages or man-in-the-middle interception.',
    author: 'NetShifters',
    price: '$1299',
    icon: 'Router',
  },
];
