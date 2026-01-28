'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import { Shield, BrainCircuit, TestTube, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const bannerImages = PlaceHolderImages.filter(img => img.id.startsWith('banner-'));
const featurePanels = [
    {
        icon: Shield,
        title: 'প্রতিরক্ষা পরিচালনা ও কৌশল',
        titleEn: 'Defense Governance & Strategy',
        description: 'বোর্ডরুম থেকে নিয়ন্ত্রক পর্যন্ত, আমাদের কৌশলগত কাঠামো সম্পূর্ণ দৃশ্যমানতা এবং নিয়ন্ত্রণ প্রদান করে।',
        descriptionEn: 'From the boardroom to the regulator, our strategic framework provides complete visibility and control.',
        link: '/dashboard'
    },
    {
        icon: BrainCircuit,
        title: 'এআই সনাক্তকরণ যুক্তি',
        titleEn: 'AI Detection Logic',
        description: 'গাণিতিক নির্ভুলতার সাথে হুমকি শনাক্ত করুন। আমাদের স্বচ্ছ এআই মডেল প্রতিটি সিদ্ধান্তকে ব্যাখ্যাযোগ্য করে তোলে।',
        descriptionEn: 'Identify threats with mathematical precision. Our transparent AI model makes every decision explainable.',
        link: '/dashboard'
    },
    {
        icon: TestTube,
        title: 'সিমুলেশন এক্সিকিউশন',
        titleEn: 'Simulation Execution',
        description: 'বাস্তবসম্মত আক্রমণ পরিস্থিতি চালান এবং আপনার প্রতিরক্ষা ব্যবস্থার কার্যকারিতা পরিমাপ করুন।',
        descriptionEn: 'Run realistic attack scenarios and measure the effectiveness of your defense mechanisms.',
        link: '/dashboard'
    }
];

export default function HomePage() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
            <div className="mr-4 flex items-center">
                <Shield className="h-6 w-6 mr-2" />
                <span className="font-bold">SimuGuard</span>
            </div>
            <div className="flex flex-1 items-center justify-end space-x-4">
                <nav className="flex items-center space-x-2">
                    <Button variant="ghost" asChild>
                      <Link href="/dashboard">
                        Dashboard
                      </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/dashboard">শুরু করুন / Get Started</Link>
                    </Button>
                </nav>
            </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] md:h-[70vh]">
          <Carousel
            plugins={[plugin.current]}
            className="w-full h-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent className="h-full">
              {bannerImages.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="w-full h-full relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter !font-headline">
              Cybersecurity Simulation Doctrine
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/80">
              We don’t just simulate risk — we govern it. একটি সাইবার গভর্নেন্স সিমুলেশন ফ্রেমওয়ার্ক।
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/dashboard">
                ড্যাশবোর্ড দেখুন / View Dashboard <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-16 md:py-24">
            <div className="mx-auto max-w-4xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl !font-headline">
                    A Multi-Surface Simulation Doctrine
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    বোর্ডরুম থেকে ল্যাব এবং অপস সেন্টার পর্যন্ত—আমাদের মতবাদটি প্রতিটি স্তরের জন্য ডিজাইন করা হয়েছে।
                </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
                {featurePanels.map((feature, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader className="items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <CardTitle className="mt-4 text-center">{feature.title}</CardTitle>
                            <p className='text-sm text-muted-foreground'>{feature.titleEn}</p>
                        </CardHeader>
                        <CardContent className="flex-grow text-center">
                            <p className="text-muted-foreground">{feature.description}</p>
                            <p className="mt-1 text-sm text-muted-foreground/80">{feature.descriptionEn}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

      </main>
      
      {/* Footer */}
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                <Shield className="h-6 w-6" />
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    SimuGuard Cybersecurity Simulation Doctrine. All rights reserved © {new Date().getFullYear()}
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
}
