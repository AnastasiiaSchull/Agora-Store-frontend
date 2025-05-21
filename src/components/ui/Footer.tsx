import { useTranslations } from "next-intl";
import Image from "next/image";
import "@/styles/main.css";


export function Footer() {
  const t = useTranslations("Footer");

  const footerSections = [
    {
      title: t("getToKnowUs"),
      links: [
        t("careers"),
        t("blog"),
        t("aboutAgora"),
        t("investorRelations"),
        t("devices"),
        t("science")
      ],
    },
    {
      title: t("makeMoneyWithUs"),
      links: [
        t("sellProducts"),
        t("sellBusiness"),
        t("sellApps"),
        t("affiliate"),
        t("advertise"),
        t("selfPublish"),
        t("hostHub"),
        t("seeMoreMoney")
      ],
    },
    {
      title: t("paymentProducts"),
      links: [
        t("businessCard"),
        t("shopPoints"),
        t("reloadBalance"),
        t("currencyConverter")
      ],
    },
    {
      title: t("letUsHelpYou"),
      links: [
        t("covid"),
        t("account"),
        t("orders"),
        t("shippingRates"),
        t("returns"),
        t("manageDevices"),
        t("help")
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
            {section.links.map((link, linkIndex) => (
              <li key={linkIndex}>{link}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="separator"></div>
    <div className="footer-bottom">
  <img src="/icons/agora.svg" alt="Agora Logo" className="footer-logo" />

  <div className="footer-bottom-right">
    
    <div className="navbar-lang">
      <img src="/icons/globe.svg" alt="Language"  />
      <span>{t("languageCode")}</span>
    </div>

    {/* location и страна */}
          <div className="navbar-location">
            <Image src="/icons/location.svg" alt="Location" width={20} height={20} />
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
