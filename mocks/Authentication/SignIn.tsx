import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';

/** Where a teammate comes in: their work email and password, with a way to reset the password or make an account. */
export function SignIn(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', '');
  const password = sharedValue(ctx, 'password', '');
  return (
    <AuthLayout
      title="Sign in to Harbor"
      subtitle="Answer customers with your team."
      question="New to Harbor?"
      link="Create an account">
      <column gap={16}>
        <TextField label="Work email" placeholder="name@example.com" {...bind(email)} />
        <column gap={4}>
          <TextField label="Password" secret={true} {...bind(password)} />
          <row x="end">
            <TextLink label="Forgot password?" />
          </row>
        </column>
        <Button label="Sign in" />
      </column>
    </AuthLayout>
  );
}
