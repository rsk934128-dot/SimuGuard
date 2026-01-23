'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ComposedChart, ResponsiveContainer } from 'recharts';
import { AlertCircle } from 'lucide-react';

const chartData = [
  { name: '0s', entropy: 0.2, arpConflicts: 2 },
  { name: '1s', entropy: 0.3, arpConflicts: 3 },
  { name: '2s', entropy: 0.5, arpConflicts: 4 },
  { name: '3s', entropy: 0.4, arpConflicts: 8 },
  { name: '4s', entropy: 0.6, arpConflicts: 5 },
  { name: '5s', entropy: 0.88, arpConflicts: 7 },
  { name: '6s', entropy: 0.91, arpConflicts: 12 },
];

export default function MathematicalThresholds() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Mathematical Thresholds</CardTitle>
            <CardDescription>Quantitative triggers for anomaly detection.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h4 className="mb-2 font-semibold">Packet Entropy & ARP Conflicts</h4>
                <div className="h-60 w-full">
                    <ResponsiveContainer>
                        <ComposedChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))',
                                }}
                            />
                            <Legend wrapperStyle={{fontSize: "12px"}}/>
                            <Bar yAxisId="left" dataKey="entropy" name="Packet Entropy (> 0.85 → Obfuscation)" barSize={20} fill="hsl(var(--primary))" />
                            <Line yAxisId="right" type="monotone" dataKey="arpConflicts" name="ARP Conflict Rate (> 10/min → Spoofing)" stroke="hsl(var(--destructive))" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="rounded-lg border bg-card p-4">
                 <h4 className="font-semibold flex items-center"><AlertCircle className="mr-2 h-5 w-5 text-destructive" /> API Call Rate &gt; Abuse</h4>
                 <div className="mt-2 text-sm text-muted-foreground">
                    <p><strong className="text-foreground">IF</strong> Abnormal increase in API requests ( &gt;5σ above baseline)</p>
                    <p><strong className="text-foreground">THEN</strong> Flag for potential credential abuse or enumeration attack.</p>
                 </div>
            </div>
        </CardContent>
    </Card>
  );
}
