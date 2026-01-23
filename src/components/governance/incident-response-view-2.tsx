import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ListChecks, GitBranch } from 'lucide-react';

export default function IncidentResponseView2() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Incident Response</CardTitle>
        <CardDescription>Secondary protocols & playbooks</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col space-y-4 p-6">
        <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-lg p-4">
            <div className="text-center">
                <GitBranch className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-muted-foreground text-sm">Escalation Path Placeholder</p>
            </div>
        </div>
        <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-sm mb-2 flex items-center"><ListChecks className="mr-2 h-4 w-4" /> Security Playbooks</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Least Privilege Access</li>
                <li>Ransomware Containment</li>
                <li>Business Email Compromise</li>
                <li>Encrypt on Threat/Rest</li>
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
