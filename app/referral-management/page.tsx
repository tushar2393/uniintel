import { ServicePage } from "@/components/site/service-page";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

const service = getService("referral-management");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/referral-management",
});

export default function Page() {
  return <ServicePage service={service} />;
}
