export type UserInfo = {
    name: string;
    surname: string;
    email: string;
    role: string;
    phoneNumber: string;
  };
  
  export async function fetchUserProfile(userId: string): Promise<UserInfo> {
    const response = await fetch(`http://localhost:5193/api/account/get-user/${userId}`, {
      method: "GET",
      credentials: "include", 
    });
  
    if (!response.ok) {
      throw new Error("Ошибка загрузки профиля");
    }
  
    return await response.json();
  }
  
 
  export type RoleResponse = {
    role: string;
    userId: number;
  };

  export async function getUserRole(): Promise<RoleResponse | null> {
    try {
      const res = await fetch("http://localhost:5193/api/account/get-user-role", {
        method: "GET",
        credentials: "include",
      });
  
      if (!res.ok) {
        console.warn("getUserRole - bad response:", res.status);
        return null;
      } 
      const data: RoleResponse = await res.json();
      return data;
    } catch (err) {
      console.error("getUserRole error:", err);
      return null;
    }
  }
