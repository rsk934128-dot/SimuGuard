import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { attackScenarios } from '@/lib/data';
import { Network } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SimulationExecutionPanel() {
    return (
        <Card className="bg-card/50 backdrop-blur-sm h-full flex flex-col border-primary/20">
            <CardHeader>
                <CardTitle className="text-lg font-light tracking-wider">Simulation Execution / সিমুলেশন التنفيذ</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                    {attackScenarios.slice(0, 3).map((scenario, index) => {
                        const isSelected = index === 1;
                        return (
                            <div
                                key={scenario.id}
                                className={cn(
                                    "flex items-center justify-between rounded-lg border p-2 pr-1 transition-all text-sm",
                                    isSelected ? "bg-primary/20 border-primary/50" : "border-transparent"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                     <span className="text-muted-foreground">{index + 1}</span>
                                    <label htmlFor={`sim-exec-${scenario.id}`} className="font-medium cursor-pointer">{scenario.nameBn} / {scenario.name}</label>
                                </div>
                                <Checkbox
                                    id={`sim-exec-${scenario.id}`}
                                    checked={isSelected}
                                    className="border-primary/50"
                                />
                            </div>
                        );
                    })}
                </div>
                 <div className="flex-grow flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-lg border-primary/20">
                    <Network className="h-16 w-16 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Response Flow / প্রতিক্রিয়া প্রবাহ</p>
                </div>
            </CardContent>
        </Card>
    );
}
