"use client";

import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { useLocale } from "@/components/LocaleProvider";

const ContactPage = () => {
  const { t } = useLocale();
  const services = t.services.items;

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
          />
        </FramerWrapper>
      </div>
    </div>
  );
};

export default ContactPage;
