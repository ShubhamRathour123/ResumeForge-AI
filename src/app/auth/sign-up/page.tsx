import { AuthForm } from '@/components/AuthForm';
import { SaasShell } from '@/components/SaasShell';

export default function SignUpPage() {
  return (
    <SaasShell>
      <AuthForm mode="sign-up" />
    </SaasShell>
  );
}
