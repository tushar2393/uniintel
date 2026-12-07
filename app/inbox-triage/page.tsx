import { ServicePage } from "@/components/site/service-page";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

const service = getService("inbox-triage");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/inbox-triage",
});

export default function Page() {
  return <ServicePage service={service} />;
}
