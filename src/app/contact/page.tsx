import type { Metadata } from "next";
import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { getDictionary } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.contact,
});

const contactPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) => {
  const { service } = await searchParams;
  const t = await getDictionary();
  const services = t.services.items;
  const selected = services.find((item) => item.id === service);

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <Mail className="h-4 w-4" />
        {t.nav.contact}
      </Badge>
      <Heading>{t.contact.heading}</Heading>
      <div className="flex w-full justify-center">
        <FramerWrapper y={0} scale={0.8} className="w-full max-w-sm">
          <ContactForm
            t={t.contact}
            services={services}
            selected={selected?.id}
          />
        </FramerWrapper>
      </div>
    </div>
  );
};

export default contactPage;
