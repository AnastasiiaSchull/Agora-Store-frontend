"use client";

import { useParams } from "next/navigation";
import CustomerProfile from "@/components/pages/profile/customerProfile";

export default function ProfilePage() {
  const { id } = useParams();

  if (!id || typeof id !== "string") {
    return <div>id not provided</div>;
  }

  return <CustomerProfile userId={id} />;
}
