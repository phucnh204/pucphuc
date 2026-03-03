

import { useEffect, useState } from "react";

export type UserRole = "admin" | "staff" | null;

export function useUserRole() {
  const [role, setRole] = useState<UserRole>(null);

  useEffect(() => {
    const userJson = sessionStorage.getItem("user");
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        setRole(user.role);
      } catch (err) {
        console.error("Parse user error:", err);
        setRole(null);
      }
    }
  }, []);

  return role;
}
