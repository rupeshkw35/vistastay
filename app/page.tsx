import { VistaStayClient } from "@/components/VistaStayClient";
import contentData from "@/data/content.json";
import type { SiteContent } from "@/types/content";

export default function Home() {
  const content = contentData as SiteContent;
  return <VistaStayClient content={content} />;
}
