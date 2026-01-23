'use client';

import { useState } from 'react';
import { attackScenarios, type AttackScenario } from '@/lib/data';
import { Siren, ShieldCheck, Activity, CheckCircle, FileText } from 'lucide-react';

import ScenariosPanel from './scenarios-panel';
import CliPanel, { type SimulationStep } from './cli-panel';
import IncidentResponsePanel from './incident-response-panel';

export default function SimulationView() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | undefined>();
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
      setResults(prev => prev.map((step, index) => index === i ? { ...step, status: 'pending' } : step));
      await new Promise(resolve => setTimeout(resolve, 700 + Math.random() * 300));
      setProgress(((i + 1) / initialSteps.length) * 100);
      setResults(prev => {
        const newResults = [...prev];
        const anomalyScore = (Math.random() * (0.95 - 0.75) + 0.75).toFixed(2);
        if (i === 2) { // Detection step
            newResults[i].text = `Detection: AI anomaly score = ${anomalyScore} (High)`;
        }
        newResults[i].status = 'completed';
        return newResults;
      });
    }

    setIsRunning(false);
  };

  const handleSelectScenario = (id: string) => {
    if (!isRunning) {
      setSelectedScenarioId(id);
      setProgress(0);
      setResults([]);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8 auto-rows-fr">
      <ScenariosPanel 
        selectedScenario={selectedScenario}
        onSelectScenario={handleSelectScenario}
        isRunning={isRunning}
      />
      <CliPanel 
        selectedScenario={selectedScenario}
        progress={progress}
        isRunning={isRunning}
        results={results}
        onRunSimulation={runSimulation}
      />
      <IncidentResponsePanel />
    </div>
  );
}
