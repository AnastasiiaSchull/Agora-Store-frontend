/*"use client";

import "@/styles/auth.css";
import { useTranslations } from "next-intl";



function SubmitButton() {
  const locale = useTranslations("Auth");

  return (
    <div>
      <input
        type="submit"
        name="submit"
        className="submit-btn"
        value={locale("continue")}
        
      />
    </div>
  );
}

export default SubmitButton;*/

"use client";

import "@/styles/auth.css";
import { useTranslations } from "next-intl";
import Spinner from "@/components/ui/Spinner";

type SubmitButtonProps = {
  isLoading?: boolean;
  color?: string;
  className?: string;
};

function SubmitButton({ isLoading = false, color = "#333", className = "" }: SubmitButtonProps) {
  const locale = useTranslations("Auth");

  return (
    <div>
      {isLoading ? (
        <div className={`submit-btn spinner-wrapper ${className}`}>
          <Spinner size="medium" color={color} />
        </div>
      ) : (
        <input
          type="submit"
          name="submit"
          className={`submit-btn ${className}`}
          value={locale("continue")}
        />
      )}
    </div>
  );
}

export default SubmitButton;
