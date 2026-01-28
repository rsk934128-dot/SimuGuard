
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Briefcase, Users, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const professionalServices = [
  {
    icon: Briefcase,
    title: 'Corporate Training Workshop',
    titleBn: 'কর্পোরেট প্রশিক্ষণ কর্মশালা',
    price: 'Starts at $2,500',
    description: 'Customized workshops for your team on advanced simulation techniques, threat modeling, and governance best practices.',
    descriptionBn: 'আপনার দলের জন্য অ্যাডভান্সড সিমুলেশন কৌশল, থ্রেট মডেলিং এবং গভর্নেন্সের সেরা অনুশীলনগুলির উপর কাস্টমাইজড কর্মশালা।',
    features: [
      'On-site or Remote Sessions',
      'Hands-on Labs with SimuGuard',
      'Covers 5-25 Employees',
      'Post-training Skill Assessment',
    ],
    featuresBn: [
      'অন-সাইট বা রিমোট সেশন',
      'SimuGuard দিয়ে হ্যান্ডস-অন ল্যাব',
      '৫-২৫ জন কর্মচারীর জন্য প্রযোজ্য',
      'প্রশিক্ষণ-পরবর্তী দক্ষতা মূল্যায়ন',
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Guided Simulation & Red Teaming',
    titleBn: 'নির্দেশিত সিমুলেশন এবং রেড টিমিং',
    price: 'Starts at $5,000',
    description: 'Our experts will run a series of targeted attack simulations against your infrastructure and provide a detailed defense posture report.',
    descriptionBn: 'আমাদের বিশেষজ্ঞরা আপনার অবকাঠামোর বিরুদ্ধে ধারাবাহিক টার্গেটেড আক্রমণ সিমুলেশন চালাবেন এবং একটি বিস্তারিত প্রতিরক্ষা ভঙ্গি প্রতিবেদন প্রদান করবেন।',
    features: [
      'Custom Attack Scenario Design',
      'Comprehensive Vulnerability Analysis',
      'Executive Summary & Board Presentation',
      'Actionable Remediation Roadmap',
    ],
    featuresBn: [
      'কাস্টম অ্যাটাক সিনারিও ডিজাইন',
      'বিস্তৃত দুর্বলতা বিশ্লেষণ',
      'নির্বাহী সারাংশ এবং বোর্ড প্রেজেন্টেশন',
      'কার্যকরী প্রতিকার রোডম্যাপ',
    ]
  },
  {
    icon: Users,
    title: 'Governance & Compliance Consulting',
    titleBn: 'গভর্নেন্স এবং কমপ্লায়েন্স কনসাল্টিং',
    price: 'Custom Quote',
    description: 'Leverage our expertise to align your cybersecurity strategy with regulatory frameworks and build a regulator-first governance model.',
    descriptionBn: 'নিয়ন্ত্রক কাঠামোর সাথে আপনার সাইবার নিরাপত্তা কৌশল সারিবদ্ধ করতে এবং একটি নিয়ন্ত্রক-প্রথম গভর্নেন্স মডেল তৈরি করতে আমাদের দক্ষতা ব্যবহার করুন।',
    features: [
      'Governance Matrix Development',
      'Regulatory Gap Analysis (e.g., GDPR, SOC2)',
      'Audit Preparation & Evidence Management',
      'CISO-level Strategic Advisory',
    ],
    featuresBn: [
      'গভর্নেন্স ম্যাট্রিক্স তৈরি',
      'নিয়ন্ত্রক গ্যাপ বিশ্লেষণ (যেমন, জিডিপিআর, এসওসি২)',
      'অডিট প্রস্তুতি এবং প্রমাণ ব্যবস্থাপনা',
      'সিআইএসও-স্তরের কৌশলগত পরামর্শ',
    ]
  },
];

const promoImage = PlaceHolderImages.find(img => img.id === 'services-promo');

export default function ServicesPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Professional Services & Training / পেশাদার পরিষেবা এবং প্রশিক্ষণ</h1>
        <p className="text-muted-foreground">
          Accelerate your team's expertise and strengthen your defense posture with our expert-led services. / আমাদের বিশেষজ্ঞ-নেতৃত্বাধীন পরিষেবাগুলির সাথে আপনার দলের দক্ষতা ত্বরান্বিত করুন এবং আপনার প্রতিরক্ষা ভঙ্গি শক্তিশালী করুন।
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
                <h2 className="text-4xl font-bold text-white text-center">Expert Guidance for Your Security Journey</h2>
            </div>
        </div>
      )}


      <div className="grid gap-8 pt-6 md:grid-cols-1 lg:grid-cols-3">
        {professionalServices.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.title} className="flex flex-col border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader className="items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{service.titleBn} / {service.title}</CardTitle>
                <CardDescription>{service.descriptionBn}</CardDescription>
                <p className="text-xs text-muted-foreground/80 mt-1">{service.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.features.map((feature, index) => (
                    <li key={feature} className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      <span>{service.featuresBn[index]} / {feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-col items-stretch">
                <div className="text-2xl font-bold text-center mb-4">{service.price}</div>
                <Button className="w-full">
                  Request a Quote / একটি উদ্ধৃতি অনুরোধ করুন
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
