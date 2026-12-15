import { cookies } from "next/headers";
import { dictionaries, type Locale } from "@/config/dictionaries";

export const getLocale = async (): Promise<Locale> =>
  (await cookies()).get("locale")?.value === "ar" ? "ar" : "en";

export const getDictionary = async () => dictionaries[await getLocale()];
