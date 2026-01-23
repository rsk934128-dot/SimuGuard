import FeatureTaxonomy from './feature-taxonomy';
import MathematicalThresholds from './mathematical-thresholds';
import Auditability from './auditability';

export default function AiDetectionView() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
      <FeatureTaxonomy />
      <MathematicalThresholds />
      <Auditability />
    </div>
  );
}
