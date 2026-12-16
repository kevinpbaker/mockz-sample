import { Inbox } from '../Inbox/Inbox';
import { Inbox as FirstInbox } from '../Inbox/Inbox.tour';
import { Settings } from '../Settings';
import { CheckEmail } from './CheckEmail';
import { SHORTEST_PASSWORD } from './checks';
import { ForgotPassword } from './ForgotPassword';
import { ForgotPassword as ForgotNotAnEmail } from './ForgotPassword.error';
import { NewPassword } from './NewPassword';
import { NewPassword as TooShort } from './NewPassword.error';
import { SignIn } from './SignIn';
import { SignIn as SignInMissing } from './SignIn.error';
import { SignIn as WrongPassword } from './SignIn.wrong-password';
import { SignUp } from './SignUp';
import { SignUp as SignUpWrong } from './SignUp.error';
import { VerifyEmail } from './VerifyEmail';

/** A password Harbor does not take yet. */
const tooShort = (password: unknown) => String(password ?? '').length < SHORTEST_PASSWORD;

export const flows = [
  {
    name: 'Sign in',
    // Every field starts empty in Play, whichever state asks for it first.
    values: { email: '', password: '' },
    steps: [
      {
        screen: SignIn,
        label: 'Sign in',
        branches: [
          { name: 'not an email', when: { value: 'email', is: 'not an email' }, to: SignInMissing },
          { name: 'no password', when: { value: 'password', is: 'empty' }, to: SignInMissing },
          // Play has no accounts to check: type a password with "wrong" in it to see this.
          { name: 'wrong password', when: { value: 'password', contains: 'wrong' }, to: WrongPassword }
        ],
        links: [
          { label: 'Forgot password?', to: ForgotPassword },
          { label: 'Create an account', to: SignUp }
        ]
      },
      { screen: Inbox }
    ]
  },
  {
    name: 'Create an account',
    values: { name: '', email: '', password: '' },
    steps: [
      {
        screen: SignUp,
        label: 'Create account',
        branches: [
          { name: 'no name', when: { value: 'name', is: 'empty' }, to: SignUpWrong },
          { name: 'not an email', when: { value: 'email', is: 'not an email' }, to: SignUpWrong },
          { name: 'the password is too short', when: (values: Record<string, unknown>) => tooShort(values.password), to: SignUpWrong }
        ],
        links: [{ label: 'Sign in', to: SignIn }]
      },
      { screen: VerifyEmail, label: 'Open email app', links: [{ label: 'Change it', to: SignUp }] },
      // A new teammate's first look at the inbox is its tour.
      { screen: FirstInbox }
    ]
  },
  {
    name: 'Reset a password',
    values: { email: '', password: '', newPassword: '' },
    steps: [
      { screen: SignIn, label: 'Forgot password?' },
      {
        screen: ForgotPassword,
        label: 'Send link',
        branches: [{ name: 'not an email', when: { value: 'email', is: 'not an email' }, to: ForgotNotAnEmail }],
        links: [{ label: 'Back to sign in', to: SignIn }]
      },
      { screen: CheckEmail, label: 'Open email app', links: [{ label: 'Send it again', to: ForgotPassword }] },
      {
        screen: NewPassword,
        label: 'Save and sign in',
        branches: [{ name: 'the password is too short', when: (values: Record<string, unknown>) => tooShort(values.newPassword), to: TooShort }],
        links: [{ label: 'Back to sign in', to: SignIn }]
      },
      { screen: Inbox }
    ]
  },
  {
    name: 'Sign out',
    values: { email: '', password: '' },
    steps: [
      { screen: Inbox, label: 'Settings' },
      { screen: Settings, label: 'Sign out' },
      { screen: SignIn }
    ]
  }
];
