"use client";
import Image from "next/image";
import "@/styles/main.css";
import { useTranslations, useLocale } from "next-intl";
import { useEffect, useState } from "react";
import api from "@/utils/axios";
import Link from "next/link";

export function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const res = await api.get("/api/account/get-user-role", {
          withCredentials: true,
        });
        setRole(res.data?.role ?? null);
      } catch {
        setRole(null); // user не авторизован
      }
    };
    fetchRole();
  }, []);

  const footerSections = [
    {
      title: t("getToKnowUs"),
      links: [
        { key: "careers", href: "/" },
        { key: "blog", href: "/" },
        { key: "aboutAgora", href: "/" },
        { key: "investorRelations", href: "/" },
        { key: "devices", href: "/" },
        { key: "science", href: "/" },
      ],
    },
    {
      title: t("makeMoneyWithUs"),
      links: [
        { key: "sellProducts", href: "/register-business" },
        { key: "sellBusiness", href: "/" },
        { key: "sellApps", href: "/" },
        { key: "affiliate", href: "/" },
        { key: "advertise", href: "/" },
        { key: "selfPublish", href: "/" },
        { key: "hostHub", href: "/" },
        { key: "seeMoreMoney", href: "/" },
      ],
    },
    {
      title: t("paymentProducts"),
      links: [
        { key: "businessCard", href: "/" },
        { key: "shopPoints", href: "/" },
        { key: "reloadBalance", href: "/" },
        { key: "currencyConverter", href: "/" },
      ],
    },
    {
      title: t("letUsHelpYou"),
      links: [
        { key: "covid", href: "/" },
        { key: "account", href: "/account", auth: true },
        { key: "orders", href: "/account/orders", auth: true },
        { key: "shippingRates", href: "/" },
        { key: "returns", href: "/account/orders", auth: true },
        { key: "manageDevices", href: "/" },
        { key: "help", href: "/account/chat", auth: true },
        { key: "faq", href: "/faq" },
      ],
    },
  ];

  return (
    <footer className="footer">
      <div className="separator"></div>
      <div className="footer-sections">
        {footerSections.map((section, index) => (
          <div key={index} className="footer-section">
            <h4>{section.title}</h4>
            <ul>
              {section.links.map((link, i) => {
                if (link.auth && role !== "Customer") return null;

                return (
                  <li key={i}>
                    <Link
                      href={`/${locale}${link.href}`}
                      className={link.href === "/" ? "no-cursor" : ""}
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="separator"></div>
      <div className="footer-bottom">
        <Link href={`/${locale}`}>
          <img
            src="/icons/agora.svg"
            alt="Agora Logo"
            className="footer-logo"
          />
        </Link>

        <div className="footer-bottom-right">
          <div className="navbar-lang">
            <img src="/icons/globe.svg" alt="Language" />
            <span>{t("languageCode")}</span>
          </div>

          {/* location и страна */}
          <div className="navbar-location">
            <Image
              src="/icons/location.svg"
              alt="Location"
              width={20}
              height={20}
            />
            <div>
              <div className="navbar-location-text">{t("deliverTo")}</div>
              <div className="navbar-location-country">{t("country")}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
