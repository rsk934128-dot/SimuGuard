import MarketplaceView from '@/components/marketplace/marketplace-view';

export default function MarketplacePage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Scenario Marketplace / সিনারিও মার্কেটপ্লেস</h1>
        <p className="text-muted-foreground">
          Discover new attack scenarios from top security researchers to enhance your simulation library. / আপনার সিমুলেশন লাইব্রেরি উন্নত করতে শীর্ষ নিরাপত্তা গবেষকদের থেকে নতুন আক্রমণ পরিস্থিতি আবিষ্কার করুন।
        </p>
      </div>
      <MarketplaceView />
    </div>
  );
}
