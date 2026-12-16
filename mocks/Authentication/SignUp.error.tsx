import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { emailError, emptyError, newPasswordError } from './checks';

/** Create account pressed too soon: each field says what is wrong until it is right. */
export function SignUp(_inputs: unknown, ctx: ComponentContext) {
  const name = sharedValue(ctx, 'name', 'Sam Okoro');
  const email = sharedValue(ctx, 'email', 'sam@juniperceramics');
  const password = sharedValue(ctx, 'password', 'mug');
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join the Juniper Ceramics team on Harbor."
      question="Already have an account?"
      link="Sign in">
      <column gap={16}>
        <TextField label="Your name" placeholder="As customers see it" error={emptyError(name, 'Enter your name.')} {...bind(name)} />
        <TextField label="Work email" placeholder="name@example.com" error={emailError(email)} {...bind(email)} />
        <TextField label="Password" hint="At least 8 characters." secret={true} error={newPasswordError(password)} {...bind(password)} />
        <Button label="Create account" />
      </column>
    </AuthLayout>
  );
}
