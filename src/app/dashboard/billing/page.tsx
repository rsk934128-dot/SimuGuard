
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, User, Users, Building } from 'lucide-react';

const subscriptionTiers = [
  {
    icon: User,
    title: 'Hobbyist',
    titleBn: 'শখের কারিগর',
    price: '$0',
    priceSuffix: '/ month',
    description: 'Perfect for individuals and students learning the ropes of cybersecurity governance.',
    descriptionBn: 'ব্যক্তি এবং শিক্ষার্থীদের জন্য উপযুক্ত যারা সাইবার নিরাপত্তা গভর্নেন্সের মূল বিষয়গুলি শিখছেন।',
    features: [
      'Access to 3 basic scenarios',
      'Run up to 5 simulations per month',
      'Community forum support',
      'Standard audit logs',
    ],
    featuresBn: [
      '৩টি বেসিক সিনারিও অ্যাক্সেস',
      'প্রতি মাসে ৫টি সিমুলেশন চালান',
      'কমিউনিটি ফোরাম সাপোর্ট',
      'স্ট্যান্ডার্ড অডিট লগ',
    ],
    cta: 'Get Started',
    ctaBn: 'শুরু করুন',
    isCurrent: true,
  },
  {
    icon: Users,
    title: 'Professional',
    titleBn: 'পেশাদার',
    price: '$49',
    priceSuffix: '/ user / month',
    description: 'For security professionals and teams who need to run continuous simulations and generate compliance reports.',
    descriptionBn: 'নিরাপত্তা পেশাদার এবং দলগুলির জন্য যাদের ক্রমাগত সিমুলেশন চালাতে হবে এবং কমপ্লায়েন্স রিপোর্ট তৈরি করতে হবে।',
    features: [
      'Access to 20+ advanced scenarios',
      'Unlimited simulations',
      'Dynamic AI defense suggestions',
      'Export audit trails (PDF, CSV)',
      'Marketplace access',
    ],
    featuresBn: [
      '২০টিরও বেশি উন্নত সিনারিও অ্যাক্সেস',
      'আনলিমিটেড সিমুলেশন',
      'ডাইনামিক এআই প্রতিরক্ষা পরামর্শ',
      'অডিট ট্রেল এক্সপোর্ট (পিডিএফ, সিএসভি)',
      'মার্কেটপ্লেস অ্যাক্সেস',
    ],
    cta: 'Upgrade to Pro',
    ctaBn: 'প্রো-তে আপগ্রেড করুন',
    isCurrent: false,
  },
  {
    icon: Building,
    title: 'Enterprise',
    titleBn: 'এন্টারপ্রাইজ',
    price: 'Custom',
    priceSuffix: '',
    description: 'For large organizations with complex compliance needs, requiring advanced integrations and dedicated support.',
    descriptionBn: 'জটিল কমপ্লায়েন্স চাহিদা সম্পন্ন বড় সংস্থাগুলির জন্য, যাদের উন্নত ইন্টিগ্রেশন এবং ডেডিকেটেড সাপোর্ট প্রয়োজন।',
    features: [
      'All features from Professional',
      'Custom scenario builder',
      'Role-Based Access Control (RBAC)',
      'SIEM/SOAR integration',
      'Dedicated support & SLA',
    ],
    featuresBn: [
      'প্রফেশনাল-এর সমস্ত ফিচার',
      'কাস্টম সিনারিও বিল্ডার',
      'ভূমিকা-ভিত্তিক অ্যাক্সেস নিয়ন্ত্রণ (RBAC)',
      'SIEM/SOAR ইন্টিগ্রেশন',
      'ডেডিকেটেড সাপোর্ট এবং এসএলএ',
    ],
    cta: 'Contact Sales',
    ctaBn: 'বিক্রয় দলের সাথে যোগাযোগ করুন',
    isCurrent: false,
  },
];

export default function BillingPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Subscription Plans / সাবস্ক্রিপশন প্ল্যান</h1>
        <p className="text-muted-foreground">
          Choose the plan that's right for your team. / আপনার দলের জন্য সঠিক প্ল্যানটি বেছে নিন।
        </p>
      </div>

      <div className="grid gap-8 pt-6 md:grid-cols-1 lg:grid-cols-3">
        {subscriptionTiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <Card key={tier.title} className={`flex flex-col border-primary/20 hover:border-primary/40 transition-all ${tier.isCurrent ? 'border-primary/60 ring-2 ring-primary/50' : ''}`}>
              <CardHeader className="items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{tier.titleBn} / {tier.title}</CardTitle>
                <CardDescription>{tier.descriptionBn}</CardDescription>
                <p className="text-xs text-muted-foreground/80">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                 <div className="text-center mb-6">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.priceSuffix}</span>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {tier.features.map((feature, index) => (
                    <li key={feature} className="flex items-start">
                      <CheckCircle className="mr-2 mt-1 h-4 w-4 shrink-0 text-green-500" />
                      <span>{tier.featuresBn[index]} / {feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isCurrent ? 'secondary' : 'default'} disabled={tier.isCurrent}>
                  {tier.isCurrent ? 'Current Plan / বর্তমান প্ল্যান' : `${tier.ctaBn} / ${tier.cta}`}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
