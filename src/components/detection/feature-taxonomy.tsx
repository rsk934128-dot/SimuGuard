import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Search, BrainCircuit } from 'lucide-react';

const features = [
    {
        icon: LineChart,
        title: 'Signal Correlation',
        description: 'Correlates diverse telemetry streams to identify complex attack patterns.',
    },
    {
        icon: Search,
        title: 'Pattern Analysis',
        description: 'Scrutinizes data for known signatures and anomalous deviations.',
    },
    {
        icon: BrainCircuit,
        title: 'Heuristic Modeling',
        description: 'Employs adaptive algorithms to predict and identify novel threat vectors.',
    },
];

export default function FeatureTaxonomy() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Core Logic</CardTitle>
                <CardDescription>The foundational pillars of the AI detection engine.</CardDescription>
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
