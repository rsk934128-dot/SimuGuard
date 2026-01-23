import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { governanceMatrix } from '@/lib/data';
  import { Badge } from '@/components/ui/badge';

  export default function GovernanceMatrix() {
    const getBadgeVariant = (layer: string) => {
      switch(layer) {
        case 'Attack': return 'destructive';
        case 'Network': return 'default';
        case 'Defense': return 'secondary';
        case 'Detection': return 'outline';
        case 'Response': return 'default';
        case 'Audit': return 'secondary';
        default: return 'outline';
      }
    }

    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Governance Matrix</CardTitle>
          <CardDescription>
            Regulator-first framing, simulation-mapped controls, and machine-generated evidence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Layer</TableHead>
                <TableHead>Policy Objective</TableHead>
                <TableHead>Control Mechanism</TableHead>
                <TableHead>Audit Evidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {governanceMatrix.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Badge variant={getBadgeVariant(row.layer)}>{row.layer}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{row.policyObjective}</TableCell>
                  <TableCell>{row.controlMechanism}</TableCell>
                  <TableCell className="text-muted-foreground">{row.auditEvidence}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
