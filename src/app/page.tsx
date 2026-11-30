import { loadPortalData } from "@/lib/portalData";
import { HomeHub } from "@/components/HomeHub";

export default function HomePage() {
  const data = loadPortalData();
  return <HomeHub data={data} />;
}
