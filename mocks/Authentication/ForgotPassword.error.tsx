import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { emailError } from './checks';

/** Send link pressed without an email address: the field says so until it is right. */
export function ForgotPassword(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', 'sam@juniperceramics');
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We will email you a link to choose a new one."
      link="Back to sign in">
      <column gap={16}>
        <TextField label="Work email" placeholder="name@example.com" error={emailError(email)} {...bind(email)} />
        <Button label="Send link" />
      </column>
    </AuthLayout>
  );
}
