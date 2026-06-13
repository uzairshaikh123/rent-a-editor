import { AuthForm } from "@/features/auth/auth-form";

export const metadata = {
  title: "Sign up | RentaEditor",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
