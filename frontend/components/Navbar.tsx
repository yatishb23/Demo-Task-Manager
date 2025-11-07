"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSignOutAlt, FaTasks } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
    };
    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("storage")); 
    router.push("/auth/login");
  };

  return (
    <nav className="w-full flex justify-between items-center p-4 bg-card border-b border-border shadow-sm">
      <div
        onClick={() => router.push("/")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <FaTasks className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground">TaskManager</h1>
      </div>
      <div className="flex items-center gap-4">
        {token ? (
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
          >
            <FaSignOutAlt className="mr-2 h-4 w-4" />
            Logout
          </Button>
        ) : (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/auth/login")}
            >
              Login
            </Button>
            <Button
              size="sm"
              onClick={() => router.push("/auth/register")}
            >
              Register
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}
