import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';

/** Harbor does not know this email and password together. It does not say which is wrong, so nobody can find out who has an account. */
export function SignIn(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', 'sam@juniperceramics.example');
  const password = sharedValue(ctx, 'password', 'wrong-glaze');
  return (
    <AuthLayout
      title="Sign in to Harbor"
      subtitle="Answer customers with your team."
      question="New to Harbor?"
      link="Create an account">
      <column gap={16}>
        <TextField label="Work email" placeholder="name@example.com" {...bind(email)} />
        <column gap={4}>
          <TextField label="Password" secret={true} error="That email and password do not match." {...bind(password)} />
          <row x="end">
            <TextLink label="Forgot password?" />
          </row>
        </column>
        <Button label="Sign in" />
      </column>
    </AuthLayout>
  );
}
