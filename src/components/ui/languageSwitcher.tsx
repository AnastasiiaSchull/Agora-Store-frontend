"use client";

import { useRouter, usePathname } from "next/navigation";
import { ChangeEvent } from "react";
import "@/styles/main.css";
import Image from "next/image";

const languages = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "ua", label: "UA" },
];

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const changeLanguage = (event: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = event.target.value;
    router.push(`/${newLocale}${pathname.replace(/^\/[a-z]{2}/, "")}`);
  };

  return (
    <div className="navbar-lang">
      <Image src="/icons/globe.svg" alt="Language" width={20} height={20} />
      <select
        onChange={changeLanguage}
        defaultValue={pathname.split("/")[1]}
        className="language-select"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
 







