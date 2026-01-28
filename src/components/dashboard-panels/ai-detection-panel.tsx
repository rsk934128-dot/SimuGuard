'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BrainCircuit, Search, Cloud } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { v: 20 }, { v: 30 }, { v: 25 }, { v: 40 }, { v: 35 }, { v: 60 },
  { v: 50 }, { v: 70 }, { v: 90 }, { v: 80 }, { v: 85 }, { v: 75 },
];

export default function AiDetectionPanel() {
    return (
        <Card className="bg-card/50 backdrop-blur-sm h-full flex flex-col border-primary/20">
            <CardHeader>
                <CardTitle className="text-lg font-light tracking-wider">Mathematical Thresholds / গাণিতিক থ্রেশহোল্ড</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between space-y-4">
                <div>
                    <p className="text-sm font-semibold">Packet Entropy / প্যাকেট এনট্রপি</p>
                    <div className="h-20">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <Area type="monotone" dataKey="v" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#colorUv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold">Feature Taxonomy / বৈশিষ্ট্য শ্রেণীবিন্যাস</p>
                        <p className="text-xs text-muted-foreground">1-to-many relationship</p>
                        <p className="text-xs text-muted-foreground">1-1 attribution</p>
                        <p className="text-sm font-semibold mt-4">Auditability / নিরীক্ষাযোগ্যতা</p>
                         <p className="font-mono text-sm text-primary">I = 0.85 * 3S + 8/n = V</p>
                    </div>
                    <div className="flex flex-col items-center space-y-4">
                         <div className="relative">
                            <Cloud className="w-16 h-16 text-primary/30" />
                            <Search className="w-10 h-10 text-primary/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <BrainCircuit className="w-16 h-16 text-primary" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
