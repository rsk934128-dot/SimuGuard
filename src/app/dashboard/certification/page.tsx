
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Award, BrainCircuit, Shield } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const certificationTiers = [
  {
    icon: Award,
    title: 'SimuGuard Certified Analyst',
    titleBn: 'সিমুগার্ড সার্টিফাইড অ্যানালিস্ট',
    price: '$199',
    description: 'Master the fundamentals of running simulations, interpreting results, and generating audit reports. Ideal for security analysts and SOC operators.',
    descriptionBn: 'সিমুলেশন চালানো, ফলাফল ব্যাখ্যা করা এবং অডিট রিপোর্ট তৈরি করার মূল বিষয়গুলিতে দক্ষতা অর্জন করুন। নিরাপত্তা বিশ্লেষক এবং এসওসি অপারেটরদের জন্য আদর্শ।',
    features: [
      'Core Simulation Execution',
      'AI-Assisted Result Analysis',
      'Audit Trail Interpretation',
      'Basic Governance Principles',
    ],
    featuresBn: [
      'কোর সিমুলেশন এক্সিকিউশন',
      'এআই-সহায়তায় ফলাফল বিশ্লেষণ',
      'অডিট ট্রেল ব্যাখ্যা',
      'বেসিক গভর্নেন্স নীতিমালা',
    ]
  },
  {
    icon: BrainCircuit,
    title: 'SimuGuard Certified Strategist',
    titleBn: 'সিমুগার্ড সার্টিফাইড স্ট্র্যাটেজিস্ট',
    price: '$499',
    description: 'Learn to design custom scenarios, configure detection logic, and align security posture with regulatory requirements. For security architects and managers.',
    descriptionBn: 'কাস্টম সিনারিও ডিজাইন করা, সনাক্তকরণ যুক্তি কনফিগার করা এবং নিয়ন্ত্রক প্রয়োজনীয়তার সাথে নিরাপত্তা ভঙ্গি একীভূত করতে শিখুন। নিরাপত্তা স্থপতি এবং পরিচালকদের জন্য।',
    features: [
      'Custom Scenario Design',
      'AI Detection Logic Tuning',
      'Governance Matrix Management',
      'Advanced Reporting & Compliance',
    ],
    featuresBn: [
        'কাস্টম সিনারিও ডিজাইন',
        'এআই ডিটেকশন লজিক টিউনিং',
        'গভর্নেন্স ম্যাট্রিক্স ম্যানেজমেন্ট',
        'অ্যাডভান্সড রিপোর্টিং এবং কমপ্লায়েন্স',
    ]
  },
  {
    icon: Shield,
    title: 'SimuGuard Certified Expert',
    titleBn: 'সিমুগার্ড সার্টিফাইড এক্সপার্ট',
    price: '$999',
    description: 'Achieve mastery over the entire SimuGuard ecosystem, including API integration, advanced threat modeling, and developing new scenarios for the marketplace.',
    descriptionBn: 'এপিআই ইন্টিগ্রেশন, অ্যাডভান্সড থ্রেট মডেলিং এবং মার্কেটপ্লেসের জন্য নতুন সিনারিও তৈরি সহ সম্পূর্ণ সিমুগার্ড ইকোসিস্টেমের উপর দক্ষতা অর্জন করুন।',
    features: [
      'Full Platform Mastery',
      'API & System Integration',
      'Advanced Threat Modeling',
      'Marketplace Scenario Development',
    ],
    featuresBn: [
        'সম্পূর্ণ প্ল্যাটফর্ম মাস্টারি',
        'এপিআই এবং সিস্টেম ইন্টিগ্রেশন',
        'অ্যাডভান্সড থ্রেট মডেলিং',
        'মার্কেটপ্লেস সিনারিও ডেভেলপমেন্ট',
    ]
  },
];

const promoImage = PlaceHolderImages.find(img => img.id === 'certification-promo');

export default function CertificationPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">SimuGuard Certification Program / সিমুগার্ড সার্টিফিকেশন প্রোগ্রাম</h1>
        <p className="text-muted-foreground">
          Validate your cybersecurity simulation and governance expertise. / আপনার সাইবার নিরাপত্তা সিমুলেশন এবং গভর্নেন্স দক্ষতা যাচাই করুন।
        </p>
      </div>

      {promoImage && (
         <div className="relative w-full h-64 rounded-lg overflow-hidden">
            <Image
                src={promoImage.imageUrl}
                alt={promoImage.description}
                fill
                className="object-cover"
                data-ai-hint={promoImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <h2 className="text-4xl font-bold text-white text-center">Become a Certified Professional</h2>
            </div>
        </div>
      )}


      <div className="grid gap-8 pt-6 md:grid-cols-1 lg:grid-cols-3">
        {certificationTiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <Card key={tier.title} className="flex flex-col border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader className="items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{tier.titleBn} / {tier.title}</CardTitle>
                <CardDescription>{tier.descriptionBn}</CardDescription>
                <p className="text-xs text-muted-foreground/80">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {tier.features.map((feature, index) => (
                    <li key={feature} className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      <span>{tier.featuresBn[index]} / {feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-col items-stretch">
                <div className="text-3xl font-bold text-center mb-4">{tier.price}</div>
                <Button className="w-full">
                  Enroll Now / এখনই নথিভুক্ত করুন
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
