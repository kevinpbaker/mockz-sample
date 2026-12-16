import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

/** A new teammate makes an account: the name customers see, a work email and a password. */
export function SignUp(_inputs: unknown, ctx: ComponentContext) {
  const name = sharedValue(ctx, 'name', '');
  const email = sharedValue(ctx, 'email', '');
  const password = sharedValue(ctx, 'password', '');
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join the Juniper Ceramics team on Harbor."
      question="Already have an account?"
      link="Sign in">
      <column gap={16}>
        <TextField label="Your name" placeholder="As customers see it" {...bind(name)} />
        <TextField label="Work email" placeholder="name@example.com" {...bind(email)} />
        <TextField label="Password" hint="At least 8 characters." secret={true} {...bind(password)} />
        <Button label="Create account" />
      </column>
    </AuthLayout>
  );
}
