'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { attackScenarios, type AttackScenario } from '@/lib/data';
import { WifiOff, GitCompareArrows, Route, Cloud, Puzzle, Plus, ShieldQuestion } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const scenarioIcons: { [key: string]: React.ElementType } = {
    'wifi-deauth': WifiOff,
    'lan-arp-spoof': GitCompareArrows,
    'dns-tunneling': Route,
    'cloud-takeover': Cloud,
    'supply-chain-injection': Puzzle,
};

type ScenariosPanelProps = {
    selectedScenario: AttackScenario | undefined;
    onSelectScenario: (id: string) => void;
    isRunning: boolean;
}

export default function ScenariosPanel({ selectedScenario, onSelectScenario, isRunning }: ScenariosPanelProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Scenarios / পরিস্থিতি</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {attackScenarios.map((scenario) => {
                        const Icon = scenarioIcons[scenario.id] || ShieldQuestion;
                        const isSelected = selectedScenario?.id === scenario.id;
                        return (
                            <div
                                key={scenario.id}
                                onClick={() => !isRunning && onSelectScenario(scenario.id)}
                                className={cn(
                                    "flex items-center justify-between rounded-lg border p-3 pr-2 transition-all",
                                    "cursor-pointer",
                                    isRunning ? "cursor-not-allowed opacity-60" : "hover:bg-muted/50",
                                    isSelected && "bg-muted border-primary shadow-sm"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id={`scenario-${scenario.id}`}
                                        checked={isSelected}
                                        onCheckedChange={() => onSelectScenario(scenario.id)}
                                        disabled={isRunning}
                                        aria-label={`Select ${scenario.name}`}
                                    />
                                    <Icon className="h-5 w-5 text-muted-foreground" />
                                    <label htmlFor={`scenario-${scenario.id}`} className="font-medium text-sm cursor-pointer">{scenario.nameBn} / {scenario.name}</label>
                                </div>
                                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" disabled={isRunning}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
