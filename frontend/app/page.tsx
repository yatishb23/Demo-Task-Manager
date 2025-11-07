"use client";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="grow flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          Welcome to TaskManager
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
          Organize your work and life, finally. Become focused, organized, and calm
          with TaskManager. The world’s #1 task manager and to-do list app.
        </p>
        <div className="flex gap-4">
          <Button
            onClick={() => router.push("/auth/register")}
          >
            Get Started
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push("/auth/login")}
          >
            Login
          </Button>
        </div>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TaskManager. All rights reserved.</p>
      </footer>
    </div>
  );
}
