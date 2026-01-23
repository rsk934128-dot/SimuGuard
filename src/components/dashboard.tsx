import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import SimulationView from '@/components/simulation/simulation-view';
import GovernanceView from '@/components/governance/governance-view';
import AuditView from '@/components/audit/audit-view';

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          SimuGuard Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Cyber Governance Simulation Framework
        </p>
      </div>
      <Tabs defaultValue="simulation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="simulation">Simulation</TabsTrigger>
          <TabsTrigger value="governance">Governance Matrix</TabsTrigger>
          <TabsTrigger value="audit">Audit Trail</TabsTrigger>
        </TabsList>
        <TabsContent value="simulation" className="space-y-4">
          <SimulationView />
        </TabsContent>
        <TabsContent value="governance" className="space-y-4">
          <GovernanceView />
        </TabsContent>
        <TabsContent value="audit" className="space-y-4">
          <AuditView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
