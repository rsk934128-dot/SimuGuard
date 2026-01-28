'use client';

import { marketplaceScenarios } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, UserX, DatabaseZap, Router, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import * as React from 'react';

const scenarioIcons: { [key: string]: React.ElementType } = {
    'zero-day-exploit': AlertTriangle,
    'insider-threat': UserX,
    'sql-injection': DatabaseZap,
    'bgp-hijack': Router,
};

export default function MarketplaceView() {
    return (
        <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Scenario Marketplace</h1>
                <p className="text-muted-foreground">
                    Discover new attack scenarios from top security researchers to enhance your simulation library.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {marketplaceScenarios.map((scenario) => {
                    const Icon = scenarioIcons[scenario.id] || AlertTriangle;
                    return (
                        <Card key={scenario.id} className="flex flex-col bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-xl">{scenario.name}</CardTitle>
                                    <Icon className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <CardDescription>by {scenario.author}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground">{scenario.description}</p>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center">
                                <Badge variant="secondary" className="text-lg font-mono">{scenario.price}</Badge>
                                <Button size="sm" variant="outline">
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add to Library
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
