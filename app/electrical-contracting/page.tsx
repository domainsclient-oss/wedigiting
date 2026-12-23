import { ServicePage, serviceMetadata } from "@/components/sections/electrical/service-page";

export const metadata = serviceMetadata("electrical-contracting");

export default function Page() {
  return <ServicePage slug="electrical-contracting" />;
}
