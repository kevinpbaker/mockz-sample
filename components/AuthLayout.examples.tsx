import { Button } from './Button';
import * as C from './AuthLayout';
import { TextField } from './TextField';

export const AuthLayout = {
  Form: (
    <C.AuthLayout title="Reset your password" subtitle="We will email you a link to choose a new one." link="Back to sign in">
      <column gap={16}>
        <TextField label="Work email" placeholder="name@example.com" />
        <Button label="Send link" />
      </column>
    </C.AuthLayout>
  ),
  Message: (
    <C.AuthLayout title="Check your email" subtitle="We sent a link to sam@juniperceramics.example." question="Did not get it?" link="Send it again">
      <Button label="Open email app" />
    </C.AuthLayout>
  )
};
