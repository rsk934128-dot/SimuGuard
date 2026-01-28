import MarketplaceView from '@/components/marketplace/marketplace-view';

export default function MarketplacePage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Scenario Marketplace / সিনারিও মার্কেটপ্লেস</h1>
        <p className="text-muted-foreground">
          Discover scenarios from top researchers or contribute your own and earn commissions. / শীর্ষ গবেষকদের থেকে সিনারিও আবিষ্কার করুন বা আপনার নিজের অবদান রাখুন এবং কমিশন উপার্জন করুন।
        </p>
      </div>
      <MarketplaceView />
    </div>
  );
}
