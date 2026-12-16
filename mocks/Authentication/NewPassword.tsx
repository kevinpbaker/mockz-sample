import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

/** Where the link in the reset email opens: a new password, which also signs the person in. */
export function NewPassword(_inputs: unknown, ctx: ComponentContext) {
  const newPassword = sharedValue(ctx, 'newPassword', '');
  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="It replaces the old one on all your devices."
      link="Back to sign in">
      <column gap={16}>
        <TextField label="New password" hint="At least 8 characters." secret={true} {...bind(newPassword)} />
        <Button label="Save and sign in" />
      </column>
    </AuthLayout>
  );
}
