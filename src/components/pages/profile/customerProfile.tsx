"use client";

import { useEffect, useState } from "react";

type UserInfo = {
  name: string;
  surname: string;
  email: string;
  role: string;
};

export default function CustomerProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  console.log("ID. " + userId);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5193/api/account/get-user/${userId}`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          console.error("ошибка загрузки профиля");
        }
      } catch (error) {
        console.error("ошибка запроса:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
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

    
