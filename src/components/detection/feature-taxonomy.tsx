import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserCheck, Network, Activity, Cloud, FileCode, Terminal } from 'lucide-react';

const features = [
    {
        icon: UserCheck,
        title: 'User Behavior (Login Velocity, MFA)',
        description: 'Analyzes login patterns and multi-factor authentication events.',
    },
    {
        icon: Network,
        title: 'Network Plaintext Exposure',
        description: 'Detects credentials and sensitive data in unencrypted traffic.',
    },
    {
        icon: Activity,
        title: 'Network Telemetry Entropy',
        description: 'Measures randomness to identify encrypted or obfuscated data channels.',
    },
    {
        icon: Cloud,
        title: 'Cloud Configuration Drift',
        description: 'Monitors for unauthorized changes in cloud security policies.',
    },
    {
        icon: FileCode,
        title: 'Endpoint Process & File Access',
        description: 'Tracks process execution and file system interactions for anomalies.',
    },
    {
        icon: Terminal,
        title: 'Endpoint Commandline Activity',
        description: 'Scrutinizes shell commands for suspicious execution patterns.',
    },
];

export default function FeatureTaxonomy() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Feature Taxonomy</CardTitle>
                <CardDescription>Input signals for the detection model.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                <feature.icon className="h-6 w-6 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="font-semibold">{feature.title}</p>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
