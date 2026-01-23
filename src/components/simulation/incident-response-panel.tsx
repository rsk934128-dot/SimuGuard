import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GitBranch, ListChecks } from 'lucide-react';

export default function IncidentResponsePanel() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Incident Response</CardTitle>
                <CardDescription>Automated and manual response actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-lg h-32">
                    <GitBranch className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Response Flowchart</p>
                </div>
                <div className="border rounded-lg p-4 bg-muted/30">
                    <h4 className="font-semibold text-sm mb-2 flex items-center"><ListChecks className="mr-2 h-4 w-4" /> Blunt Intercept</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>Black basilbea Enpadont</li>
                        <li>Maznat IP</li>
                        <li>Ousestertenter & Alkat</li>
                        <li>fimmaldloe Audit Log</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
