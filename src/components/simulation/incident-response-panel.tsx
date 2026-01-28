import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GitBranch, ListChecks, Lightbulb, Shield } from 'lucide-react';
import { type SuggestDefenseStrategiesOutput } from '@/ai/flows/ai-suggest-defense';
import { Skeleton } from '@/components/ui/skeleton';

type IncidentResponsePanelProps = {
    suggestions: SuggestDefenseStrategiesOutput | null;
    isLoading: boolean;
};

export default function IncidentResponsePanel({ suggestions, isLoading }: IncidentResponsePanelProps) {
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-5 w-5 rounded-full" />
                        <Skeleton className="h-4 w-4/5" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <div className="pt-4 space-y-2">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            );
        }

        if (suggestions) {
            return (
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center"><Lightbulb className="mr-2 h-4 w-4 text-yellow-400" /> AI Rationale</h4>
                        <p className="text-sm text-muted-foreground">{suggestions.rationale}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center"><Shield className="mr-2 h-4 w-4 text-primary" /> Suggested Defenses</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            {suggestions.suggestedDefenses.map((defense, index) => (
                                <li key={index}>{defense}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            );
        }

        // Default placeholder content
        return (
            <>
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
            </>
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Incident Response &amp; AI Suggestions</CardTitle>
                <CardDescription>Automated responses and AI-driven recommendations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {renderContent()}
            </CardContent>
        </Card>
    );
}
