import FeatureTaxonomyPanel from '@/components/dashboard-panels/feature-taxonomy-panel';
import AiDetectionPanel from '@/components/dashboard-panels/ai-detection-panel';
import SimulationExecutionPanel from '@/components/dashboard-panels/simulation-execution-panel';
import { Clock } from '@/components/ui/clock';
import { Button } from '@/components/ui/button';
import { Search, Shield, PlayCircle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex flex-col flex-1 p-4 pt-6 space-y-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-2xl font-bold tracking-tight uppercase font-headline">
          AI Detection Logic Repository / এআই সনাক্তকরণ যুক্তি সংগ্রহস্থল
        </h1>
        <Clock />
      </div>

      <div className="grid flex-grow grid-cols-1 gap-6 md:grid-cols-3">
        <FeatureTaxonomyPanel />
        <AiDetectionPanel />
        <SimulationExecutionPanel />
      </div>

      <div className="flex items-center justify-center gap-4 py-4">
        <Button variant="outline" size="icon" className="w-16 h-12 border-primary/50 text-primary/80 hover:bg-primary/10 hover:text-primary">
            <Search className="w-6 h-6" />
        </Button>
        <Button variant="outline" className="h-12 px-6 border-primary/50 text-primary/80 hover:bg-primary/10 hover:text-primary">
            Detection Thresholds / সনাক্তকরণ থ্রেশহোল্ড
        </Button>
        <Button variant="outline" className="h-12 px-6 bg-primary/80 text-primary-foreground hover:bg-primary">
            Running Simulations / সিমুলেশন চলছে
        </Button>
      </div>
    </div>
  );
}
