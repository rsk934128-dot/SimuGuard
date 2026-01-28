import AuditView from '@/components/audit/audit-view';

export default function AuditPage() {
  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Audit Trail / অডিট ট্রেল</h1>
        <p className="text-muted-foreground">
            Review and export all simulation activities for compliance and analysis. / সম্মতি এবং বিশ্লেষণের জন্য সমস্ত সিমুলেশন কার্যকলাপ পর্যালোচনা এবং রপ্তানি করুন।
        </p>
      </div>
      <AuditView />
    </div>
  );
}
