'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { attackScenarios, type AttackScenario } from '@/lib/data';
import { PlayCircle, ShieldCheck, Siren, CheckCircle, FileText, Activity } from 'lucide-react';

type SimulationStep = {
  text: string;
  icon: React.ElementType;
  status: 'pending' | 'completed' | 'error';
};

export default function SimulationView() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | undefined>(attackScenarios[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<SimulationStep[]>([]);

  const selectedScenario = attackScenarios.find(s => s.id === selectedScenarioId);

  const runSimulation = async () => {
    if (!selectedScenario) return;

    setIsRunning(true);
    setProgress(0);
    const initialSteps: SimulationStep[] = [
      { text: `Attack Injected: ${selectedScenario.name}`, icon: Siren, status: 'pending' },
      { text: `Defense Triggered: ${selectedScenario.defense}`, icon: ShieldCheck, status: 'pending' },
      { text: 'Detection: AI anomaly score calculated', icon: Activity, status: 'pending' },
      { text: `Response: ${selectedScenario.response}`, icon: CheckCircle, status: 'pending' },
      { text: 'Audit Evidence Generated', icon: FileText, status: 'pending' },
    ];
    setResults(initialSteps);

    for (let i = 0; i < initialSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
      setProgress(((i + 1) / initialSteps.length) * 100);
      setResults(prev => {
        const newResults = [...prev];
        const anomalyScore = (Math.random() * (0.95 - 0.75) + 0.75).toFixed(2);
        if (i === 2) {
            newResults[i].text = `Detection: AI anomaly score = ${anomalyScore} (High)`;
        }
        newResults[i].status = 'completed';
        return newResults;
      });
    }

    setIsRunning(false);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Run a Simulation</CardTitle>
          <CardDescription>Select an attack scenario to test your defenses.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="attack-scenario" className="text-sm font-medium">Attack Scenario</label>
            <Select onValueChange={setSelectedScenarioId} defaultValue={selectedScenarioId} disabled={isRunning}>
              <SelectTrigger id="attack-scenario">
                <SelectValue placeholder="Select a scenario" />
              </SelectTrigger>
              <SelectContent>
                {attackScenarios.map(scenario => (
                  <SelectItem key={scenario.id} value={scenario.id}>
                    {scenario.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {selectedScenario && (
             <Card className="bg-muted/50">
                <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">{selectedScenario.description}</p>
                </CardContent>
             </Card>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={runSimulation} disabled={isRunning || !selectedScenario} className="w-full">
            <PlayCircle className="mr-2 h-4 w-4" />
            {isRunning ? 'Simulation in Progress...' : 'Run Simulation'}
          </Button>
        </CardFooter>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Real-Time Results</CardTitle>
          <CardDescription>Watch the simulation unfold step-by-step.</CardDescription>
        </CardHeader>
        <CardContent>
          {isRunning && <Progress value={progress} className="mb-4" />}
          <ScrollArea className="h-64 w-full rounded-md border p-4">
            {results.length > 0 ? (
              <ul className="space-y-4">
                {results.map((step, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step.status === 'completed' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      <step.icon className="h-5 w-5" />
                    </div>
                    <span className={`text-sm ${step.status === 'completed' ? 'text-foreground' : 'text-muted-foreground'}`}>{step.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <p>Simulation results will appear here.</p>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
