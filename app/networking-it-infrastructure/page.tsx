import { ServicePage, serviceMetadata } from "@/components/sections/electrical/service-page";

export const metadata = serviceMetadata("networking-it-infrastructure");

export default function Page() {
  return <ServicePage slug="networking-it-infrastructure" />;
}
