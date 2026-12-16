import { bind, sharedValue, type ComponentContext } from 'gesso-framework';

import { AuthLayout } from '../../components/AuthLayout';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { newPasswordError } from './checks';

/** The new password is too short: the field says so until it is long enough. */
export function NewPassword(_inputs: unknown, ctx: ComponentContext) {
  const newPassword = sharedValue(ctx, 'newPassword', 'mug');
  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="It replaces the old one on all your devices."
      link="Back to sign in">
      <column gap={16}>
        <TextField label="New password" hint="At least 8 characters." secret={true} error={newPasswordError(newPassword)} {...bind(newPassword)} />
        <Button label="Save and sign in" />
      </column>
    </AuthLayout>
  );
}
