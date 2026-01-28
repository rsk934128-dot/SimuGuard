import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

const telemetryItems = [
    { id: 'behavior', label: 'User Behavior (Login Velocity, MFA)', labelBn: 'ব্যবহারকারীর আচরণ (লগইন ভেলোসিটি, এমএফএ)', checked: true },
    { id: 'network-plaintext', label: 'Network Plaintext (Flows, Protocol)', labelBn: 'নেটওয়ার্ক প্লেইনটেক্সট (ফ্লো, প্রোটোকল)', checked: true },
    { id: 'network-telemetry', label: 'Network Telemetry & C2', labelBn: 'নেটওয়ার্ক টেলিমেট্রি এবং সি২', checked: false },
];

const governanceItems = [
    { category: 'Governance Matrix', categoryBn: 'গভর্নেন্স ম্যাট্রিক্স', items: ['Mutable/Immutable State', 'Thread-based Prioritization', 'Regulatory Controls'] },
    { category: 'Console Audit Events', categoryBn: 'কনসোল অডিট ইভেন্টস', items: ['Session Lifecycle', 'Privileged Opacity'] },
    { category: 'Historical Forensics', categoryBn: 'ঐতিহাসিক ফরেনসিক', items: ['IoC Tradecraft', 'Board-level Burdening', 'Kit Org Baselines'] },
];

export default function FeatureTaxonomyPanel() {
    return (
        <Card className="bg-card/50 backdrop-blur-sm h-full flex flex-col border-primary/20">
            <CardHeader>
                <CardTitle className="text-lg font-light tracking-wider">Feature Taxonomy / বৈশিষ্ট্য শ্রেণীবিন্যাস</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between space-y-4 text-xs">
                <div className="space-y-2">
                    <p className="font-semibold text-primary/80">Signal Mimesis/Degen / সংকেত অনুকরণ/ডিজেন</p>
                    {telemetryItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                            <Checkbox id={item.id} checked={item.checked} className="border-primary/50" />
                            <label htmlFor={item.id} className="text-muted-foreground">{item.labelBn} / {item.label}</label>
                        </div>
                    ))}
                </div>
                
                <Separator className="my-2 bg-primary/20" />

                <div className="space-y-3 overflow-y-auto">
                    {governanceItems.map((group) => (
                        <div key={group.category}>
                            <p className="font-semibold text-primary/80">{group.categoryBn} / {group.category}</p>
                            <ul className="list-disc list-inside pl-2 mt-1 space-y-1 text-muted-foreground">
                                {group.items.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
