import { ReferralLeakageCalculator } from "@/components/tools/referral-leakage-calculator";
import { ToolPage } from "@/components/tools/tool-page";
import { pageMetadata } from "@/lib/seo";
import { referralLeakageCalculator } from "@/lib/tools";

export const metadata = pageMetadata({
  title: referralLeakageCalculator.metaTitle,
  description: referralLeakageCalculator.metaDescription,
  path: `/tools/${referralLeakageCalculator.slug}`,
});

export default function Page() {
  return (
    <ToolPage tool={referralLeakageCalculator}>
      <ReferralLeakageCalculator />
    </ToolPage>
  );
}
