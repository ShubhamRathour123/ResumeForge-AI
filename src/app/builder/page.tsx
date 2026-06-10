import { BuilderClient } from '@/components/BuilderClient';
import { SaasShell } from '@/components/SaasShell';

export default function BuilderPage() {
  return (
    <SaasShell>
      <BuilderClient />
    </SaasShell>
  );
}
