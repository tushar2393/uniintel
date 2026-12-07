import { PaCostCalculator } from "@/components/tools/pa-cost-calculator";
import { ToolPage } from "@/components/tools/tool-page";
import { pageMetadata } from "@/lib/seo";
import { priorAuthCalculator } from "@/lib/tools";

export const metadata = pageMetadata({
  title: priorAuthCalculator.metaTitle,
  description: priorAuthCalculator.metaDescription,
  path: `/tools/${priorAuthCalculator.slug}`,
});

export default function Page() {
  return (
    <ToolPage tool={priorAuthCalculator}>
      <PaCostCalculator />
    </ToolPage>
  );
}
