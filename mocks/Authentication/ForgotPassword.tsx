import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

/** Asks for the email to send a reset link to. It starts with what was typed on Sign in. */
export function ForgotPassword(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', '');
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We will email you a link to choose a new one."
      link="Back to sign in">
      <column gap={16}>
        <TextField label="Work email" placeholder="name@example.com" {...bind(email)} />
        <Button label="Send link" />
      </column>
    </AuthLayout>
  );
}
