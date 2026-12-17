import { AuthForm } from "../components/AuthForm";
import { AuthLayout } from "../components/AuthLayout";

export function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      description="Protect your progression and continue your adventure across devices."
    >
      <AuthForm mode="register" />
    </AuthLayout>
  );
}
