'use client';

import { marketplaceScenarios } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, UserX, DatabaseZap, Router, PlusCircle, UploadCloud, ArrowRight } from 'lucide-react';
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
        <div className="flex-1 space-y-6 pt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {marketplaceScenarios.map((scenario) => {
                    const Icon = scenarioIcons[scenario.id] || AlertTriangle;
                    return (
                        <Card key={scenario.id} className="flex flex-col bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-xl">{scenario.nameBn} / {scenario.name}</CardTitle>
                                    <Icon className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <CardDescription>by {scenario.author}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground">{scenario.descriptionBn}</p>
                                <p className="text-xs text-muted-foreground/80 mt-2">{scenario.description}</p>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center">
                                <Badge variant="secondary" className="text-lg font-mono">{scenario.price}</Badge>
                                <Button size="sm" variant="outline">
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add to Library / যোগ করুন
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
                <Card className="flex flex-col items-center justify-center text-center bg-primary/10 border-primary/30 border-2 border-dashed hover:bg-primary/20 hover:border-primary/40 transition-all">
                    <CardHeader className="items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-2">
                            <UploadCloud className="h-6 w-6" />
                        </div>
                        <CardTitle>Become a Contributor / অবদানকারী হোন</CardTitle>
                        <CardDescription>Publish your scenarios and get rewarded. / আপনার সিনারিও প্রকাশ করুন এবং পুরস্কৃত হোন।</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground">Share your expertise with the community. We offer a competitive commission on every sale. / সম্প্রদায়ের সাথে আপনার দক্ষতা শেয়ার করুন। আমরা প্রতিটি বিক্রয়ের উপর একটি প্রতিযোগিতামূলক কমিশন অফার করি।</p>
                    </CardContent>
                    <CardFooter>
                        <Button>
                            Learn More / আরও জানুন <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
