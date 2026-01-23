import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Network } from 'lucide-react';

export default function IncidentResponseView1() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Incident Response</CardTitle>
        <CardDescription>Primary response flow</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center p-6">
         <div className="flex items-center justify-center h-full w-full border-2 border-dashed rounded-lg p-8">
            <div className="text-center">
                <Network className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Response Flowchart Placeholder</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
