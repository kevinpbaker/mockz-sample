import { map } from 'rxjs';

import { sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';

/** After Send link. It says the same for any address, so nobody can find out who has an account. */
export function CheckEmail(_inputs: unknown, ctx: ComponentContext) {
  const email = sharedValue(ctx, 'email', 'sam@juniperceramics.example');
  return (
    <AuthLayout
      title="Check your email"
      subtitle={email.pipe(map(address => `If ${address} has an account, a link is on its way. It works for one hour.`))}
      question="Did not get it?"
      link="Send it again">
      <Button label="Open email app" />
    </AuthLayout>
  );
}
