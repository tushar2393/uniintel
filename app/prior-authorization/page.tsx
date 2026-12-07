import { ServicePage } from "@/components/site/service-page";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

const service = getService("prior-authorization");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/prior-authorization",
});

export default function Page() {
  return <ServicePage service={service} />;
}
