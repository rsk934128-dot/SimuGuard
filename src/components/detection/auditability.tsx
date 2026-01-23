import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GitBranch, ListChecks, Play, Pause, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Auditability() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Governance Layers</CardTitle>
        <CardDescription>Ensuring transparent and verifiable AI decisions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-lg">
            <GitBranch className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-sm text-muted-foreground">Decision Tree Placeholder</p>
        </div>
        <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-sm mb-2 flex items-center"><ListChecks className="mr-2 h-4 w-4" /> Feedback & Reporting</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>User-reported false positives</li>
                <li>Analyst-driven root cause triaging</li>
                <li>Declarative actions for model retraining</li>
                <li>Auto-generated compliance reports</li>
            </ul>
        </div>
        <div className="flex items-center justify-center space-x-2">
            <Button variant="ghost" size="icon">
                <Play className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <Pause className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <FastForward className="h-5 w-5" />
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
