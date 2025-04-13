"use client";

import { useEffect, useState } from "react";
import { fetchUserProfile, UserInfo } from "@/services/user";

export default function CustomerProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  console.log("ID. " + userId);
  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await fetchUserProfile(userId);
        setUser(data);
      } catch (error) {
        console.error("Ошибка при загрузке профиля:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [userId]);

  if (loading) return <div>loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Profile</h1>
      <p><strong>First Name:</strong> {user.name}</p>
      <p><strong>Last Name:</strong> {user.surname}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </div>
  );
  
}

    
