import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Layers, Cog } from 'lucide-react';

const governanceItems = [
    'Governance Matrix',
    'Threat Intelligence Feeds',
    'Security Policy Framework',
    'Compliance Reporting',
    'Incident Response Playbooks',
];

export default function DefenseGovernancePanel() {
    return (
        <Card className="bg-card/50 backdrop-blur-sm h-full flex flex-col border-primary/20">
            <CardHeader>
                <CardTitle className="text-lg font-light tracking-wider">Defense Governance & Strategy</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
                <div className="flex justify-center items-center py-8">
                    <Layers className="w-24 h-24 text-primary opacity-75" />
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                    {governanceItems.map(item => <p key={item} className="truncate">{item}</p>)}
                </div>
                <div className="flex justify-around items-center pt-8">
                    <Cog className="w-8 h-8 text-primary/70 animate-spin [animation-duration:10s]" />
                    <Cog className="w-12 h-12 text-primary/90 animate-spin [animation-duration:15s] [animation-direction:reverse]" />
                </div>
            </CardContent>
        </Card>
    );
}
