import { BehaviorSubject, combineLatest, map } from 'rxjs';

import { focusRing, interactive, percent, type UiChild, type UiKeyboardEvent } from 'gesso-core';
import { controlled, themeTokenCell, type Inputs } from 'gesso-framework';

import { controlSizes } from '../theme';
import { Icon } from './Icon';

const SHOW = new URL('../assets/icons/eye.svg', import.meta.url).href;
const HIDE = new URL('../assets/icons/eye-off.svg', import.meta.url).href;

/** The eye in a secret field: muted, and full ink under the pointer. Made once and shared. */
const PRESS = interactive({ hover: true, press: true, hovered: { color: 'text' }, pressed: { opacity: 0.74 } });
const RING = focusRing();

/**
 * A labeled field to type in. Its text goes through `value` (or
 * `defaultValue`) and `onChange`. `error` says what is wrong under the
 * field and turns its edge red; `hint` says what to type there until
 * something is wrong. `multiline` makes it a taller box; `secret` hides
 * what is typed, with an eye at the end to show it.
 */
export function TextField(
  inputs: Inputs<{
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    hint?: string;
    error?: string;
    multiline?: boolean;
    secret?: boolean;
  }>
): UiChild {
  const sizes = themeTokenCell(controlSizes);
  const value = controlled({ component: 'TextField', name: 'value', source: inputs.value, initial: inputs.defaultValue, fallback: '', onChange: inputs.onChange });
  const shown = new BehaviorSubject(false);
  const turn = () => shown.next(!shown.value);
  const secret = inputs.secret.pipe(map(secret => secret === true));
  const wrong = inputs.error.pipe(map(error => error !== undefined));
  return (
    <column gap={4} modifiers={[sizes.modifier]}>
      <text text={inputs.label} textStyle="label" />
      <box position="relative">
        <editabletext
          role="textbox"
          label={inputs.label}
          value={value.value}
          placeholder={inputs.placeholder.pipe(map(placeholder => placeholder ?? ''))}
          multiline={inputs.multiline.pipe(map(multiline => multiline === true))}
          secret={combineLatest([secret, shown]).pipe(map(([isSecret, isShown]) => isSecret && !isShown))}
          textStyle="input"
          placeholderColor="textMuted"
          width={percent(100)}
          minHeight={combineLatest([sizes, inputs.multiline]).pipe(map(([tokens, multiline]) => (multiline === true ? 120 : tokens.medium.height)))}
          verticalAlign={inputs.multiline.pipe(map(multiline => (multiline === true ? 'top' : 'middle')))}
          paddingLeft={12}
          // mockz-accept off-scale: as wide as the eye's button, so a long password does not run under it
          paddingRight={combineLatest([sizes, secret]).pipe(map(([tokens, isSecret]) => (isSecret ? tokens.medium.height : 12)))}
          paddingY={8}
          borderRadius="medium"
          borderWidth={1}
          borderColor={wrong.pipe(map(isWrong => (isWrong ? 'danger' : 'controlBorder')))}
          backgroundColor="controlBackground"
          onInput={event => value.change(event.value)}
        />
        {secret.pipe(
          map(isSecret =>
            isSecret
              ? [
                  <row
                    key="eye"
                    role="button"
                    label={shown.pipe(map(isShown => (isShown ? 'Hide password' : 'Show password')))}
                    focusable={true}
                    modifiers={[PRESS, RING]}
                    transition={{ opacity: 'press' }}
                    onClick={turn}
                    onKeyDown={(event: UiKeyboardEvent) => {
                      if (event.key === ' ' || event.key === 'Enter') {
                        turn();
                        event.preventDefault();
                      }
                    }}
                    position="absolute"
                    top={0}
                    right={0}
                    width={sizes.select(tokens => tokens.medium.height)}
                    height={sizes.select(tokens => tokens.medium.height)}
                    x="center"
                    y="center"
                    borderRadius="medium"
                    color="textMuted">
                    <Icon src={shown.pipe(map(isShown => (isShown ? HIDE : SHOW)))} />
                  </row>
                ]
              : []
          )
        )}
      </box>
      {combineLatest([inputs.error, inputs.hint]).pipe(
        map(([error, hint]) =>
          error !== undefined
            ? [<text key="error" text={error} textStyle="bodySmall" color="danger" />]
            : hint !== undefined
              ? [<text key="hint" text={hint} textStyle="bodySmall" color="textMuted" />]
              : []
        )
      )}
    </column>
  );
}
