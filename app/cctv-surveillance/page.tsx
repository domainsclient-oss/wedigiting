import { ServicePage, serviceMetadata } from "@/components/sections/electrical/service-page";

export const metadata = serviceMetadata("cctv-surveillance");

export default function Page() {
  return <ServicePage slug="cctv-surveillance" />;
}
