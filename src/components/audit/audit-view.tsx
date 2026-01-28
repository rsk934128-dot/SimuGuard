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
import { Badge } from '@/components/ui/badge';
import { auditLogs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function AuditView() {
  const getStatusVariant = (status: 'Completed' | 'Failed' | 'In Progress') => {
    if (status === 'Completed') return 'default';
    if (status === 'Failed') return 'destructive';
    return 'secondary';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Simulation Audit Trail / সিমুলেশন অডিট ট্রেল</CardTitle>
            <CardDescription>
            A verifiable log of all simulation activities for compliance and review. / সম্মতি এবং পর্যালোচনার জন্য সমস্ত সিমুলেশন কার্যকলাপের একটি যাচাইযোগ্য লগ।
            </CardDescription>
        </div>
        <Button>
            <Download className="mr-2 h-4 w-4" />
            Download PDF / পিডিএফ ডাউনলোড করুন
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Simulation ID / সিমুলেশন আইডি</TableHead>
              <TableHead>Attack Type / আক্রমণের ধরন</TableHead>
              <TableHead>Date / তারিখ</TableHead>
              <TableHead>Status / অবস্থা</TableHead>
              <TableHead>Anomaly Score / অ্যানোমালি স্কোর</TableHead>
              <TableHead>Outcome / ফলাফল</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-mono text-xs">{log.id}</TableCell>
                <TableCell className="font-medium">{log.attackType}</TableCell>
                <TableCell>{log.date}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(log.status)}>{log.status}</Badge>
                </TableCell>
                <TableCell>
                    <span className={`font-semibold ${log.anomalyScore > 0.9 ? 'text-destructive' : log.anomalyScore > 0.75 ? 'text-orange-500' : 'text-green-600'}`}>
                        {log.anomalyScore.toFixed(2)}
                    </span>
                </TableCell>
                <TableCell className="text-muted-foreground">{log.outcome}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
