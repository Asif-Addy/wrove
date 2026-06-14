import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";

export const metadata: Metadata = {
  title: "Create your account",
};

export default function SignupPage() {
  return <AuthCard mode="signup" />;
}
