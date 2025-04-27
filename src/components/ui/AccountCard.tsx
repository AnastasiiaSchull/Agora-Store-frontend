import Link from "next/link";

interface AccountCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

export function AccountCard({ icon, title, description, href }: AccountCardProps) {
  return (
    <Link href={href} className="account-card">
      <div className="account-card-icon">
        {icon}
      </div>
      <div className="account-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
}
