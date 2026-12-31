"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";

import type { Dictionary } from "@/config/dictionaries";

interface ContactFormProps {
  t: Dictionary["contact"];
  services: Dictionary["services"]["items"];
  /** Id of the service to preselect */
  selected?: string;
}

const ContactForm = ({ t, services, selected = "" }: ContactFormProps) => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [service, setService] = useState(selected);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && services.some((item) => item.id === requested)) setService(requested);
  }, [services]);
  const [isPending, startTransition] = useTransition();

  // onSubmit instead of action: React resets action forms, which would erase the message on failure
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", { method: "POST", body: formData });
        if (!response.ok) setError(t.failed);
        else router.push("/");
      } catch {
        setError(t.failed);
      }
    });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>{t.formTitle}</CardTitle>
          <CardDescription>
            {t.formNote}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full max-w-sm items-center gap-1.5 mt-2">
            <Label htmlFor="name">{t.name}</Label>
            <Input
              id="name"
              type="text"
              name="name"
              required
              placeholder={t.namePlaceholder}
            />
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5 mt-2">
            <Label htmlFor="email">{t.email}</Label>
            <Input
              id="email"
              type="email"
              name="SenderEmail"
              required
              placeholder={t.emailPlaceholder}
            />
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5 mt-2">
            <Label htmlFor="service">{t.service}</Label>
            <select
              id="service"
              name="service"
              value={service}
              onChange={(event) => setService(event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">{t.generalQuestion}</option>
              {services.map(({ id, title }) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5 mt-2">
            <Label htmlFor="message">{t.message}</Label>
            <textarea
              id="message"
              placeholder={t.messagePlaceholder}
              name="message"
              required
              className=" resize-none flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            ></textarea>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          {error && (
            <p role="alert" className="w-full rounded-md border border-destructive bg-muted p-3 text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? t.sending : t.submit}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ContactForm;
