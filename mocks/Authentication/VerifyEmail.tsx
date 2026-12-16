import { map } from 'rxjs';

import { sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';

/** After Create account: the link to confirm the email went to what was typed there. */
export function VerifyEmail(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', 'sam@juniperceramics.example');
  return (
    <AuthLayout
      title="Confirm your email"
      subtitle={email.pipe(map(address => `We sent a link to ${address}. Open it to finish your account.`))}
      question="Wrong address?"
      link="Change it">
      <Button label="Open email app" />
    </AuthLayout>
  );
}
