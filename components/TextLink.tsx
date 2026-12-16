import { focusRing, interactive, type UiChild, type UiKeyboardEvent } from 'gesso-core';
import { themeTokenCell, type Inputs } from 'gesso-framework';

import { controlSizes } from '../theme';

/** A little lighter under the pointer, lighter still while pressed. Made once and shared. */
const PRESS = interactive({ hover: true, press: true, hovered: { opacity: 0.88 }, pressed: { opacity: 0.74 } });
const RING = focusRing();

/**
 * Words that go to another screen, such as Forgot password? under a
 * field. It is as tall as a finger needs on a touch screen.
 */
export function TextLink(inputs: Inputs<{ label: string; onPress?: () => void }>): UiChild {
  const sizes = themeTokenCell(controlSizes);
  const press = () => inputs.onPress.emit();
  return (
    <row
      role="link"
      label={inputs.label}
      focusable={true}
      modifiers={[sizes.modifier, PRESS, RING]}
      transition={{ opacity: 'press' }}
      onClick={press}
      onKeyDown={(event: UiKeyboardEvent) => {
        if (event.key === 'Enter') {
          press();
          event.preventDefault();
        }
      }}
      height={sizes.select(tokens => tokens.target)}
      y="center"
      flexShrink={0}
      borderRadius="small">
      <text text={inputs.label} textStyle="bodyStrong" color="primary" textWrap="none" />
    </row>
  );
}
