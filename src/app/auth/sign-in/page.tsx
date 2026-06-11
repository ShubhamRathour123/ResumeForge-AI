import { AuthForm } from '@/components/AuthForm';
import { SaasShell } from '@/components/SaasShell';

export default function SignInPage() {
  return (
    <SaasShell>
      <AuthForm mode="sign-in" />
    </SaasShell>
  );
}
