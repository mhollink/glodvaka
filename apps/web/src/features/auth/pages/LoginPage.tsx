import { AuthForm } from "../components/AuthForm";
import { AuthLayout } from "../components/AuthLayout";

export function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to your GLÓÐVAKA account."
    >
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
