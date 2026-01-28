'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type AttackScenario } from '@/lib/data';
import { PlayCircle, Square } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SimulationStep = {
  text: string;
  icon: React.ElementType;
  status: 'pending' | 'completed' | 'error';
};

type CliPanelProps = {
    selectedScenario: AttackScenario | undefined;
    progress: number;
    isRunning: boolean;
    results: SimulationStep[];
    onRunSimulation: () => void;
}

export default function CliPanel({ selectedScenario, progress, isRunning, results, onRunSimulation }: CliPanelProps) {
    const scenarioName = selectedScenario ? `${selectedScenario.nameBn} / ${selectedScenario.name}` : '...select scenario';
    const command = `actovim init --scenario "${scenarioName}"`;
    const runCommand = `actovim run --duration 300s`;

    return (
        <Card className="font-code bg-slate-900/70 text-green-300 border-green-300/20 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-green-300 flex justify-between items-center">
                    <span>CLI Usage / সিএলআই ব্যবহার</span>
                    <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="h-[260px] flex flex-col">
                <div className="bg-black/50 p-4 rounded-lg flex-grow flex flex-col relative">
                     <p className="text-green-300/80"><span className="text-green-300/50 mr-1">$</span>{command}</p>
                    {(isRunning || (results.length > 0 && progress === 100)) && (
                         <div className="mt-2">
                             <p className="text-green-300/80"><span className="text-green-300/50 mr-1">$</span>{runCommand}</p>
                             <Progress value={progress} className={cn("mt-2 h-2", progress === 100 ? "bg-green-800/50" : "bg-blue-800/50", "[&>div]:bg-green-400")} />
                         </div>
                    )}
                    <ScrollArea className="flex-grow mt-4 text-xs">
                         <div className="text-green-300/70 space-y-1 pr-4">
                            {results.map((step, index) => (
                                <p key={index} className="flex gap-2">
                                    <span className={cn('text-green-400', { 'text-yellow-400 animate-pulse': step.status === 'pending'})}>
                                        {step.status === 'completed' ? '[OK]' : '[..]'}
                                    </span> 
                                    <span>{step.text}</span>
                                </p>
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="absolute bottom-4 right-4">
                        <Button 
                            size="sm"
                            className="bg-green-500/10 text-green-300 hover:bg-green-500/20 border border-green-400/20"
                            onClick={onRunSimulation} 
                            disabled={isRunning || !selectedScenario}
                        >
                            {isRunning ? <Square className="mr-2 h-4 w-4 animate-pulse" /> : <PlayCircle className="mr-2 h-4 w-4" />}
                            {isRunning ? 'Running...' : 'Run'}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
