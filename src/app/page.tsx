import { SiteApp } from "@/components/layout/SiteApp";
import { getDictionaries } from "@/i18n";

export default function Page({ searchParams }: PageProps<"/">) {
  void searchParams;

  return <SiteApp dictionaries={getDictionaries()} />;
}
