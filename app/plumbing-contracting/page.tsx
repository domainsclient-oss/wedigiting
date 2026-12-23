import { ServicePage, serviceMetadata } from "@/components/sections/electrical/service-page";

export const metadata = serviceMetadata("plumbing-contracting");

export default function Page() {
  return <ServicePage slug="plumbing-contracting" />;
}
