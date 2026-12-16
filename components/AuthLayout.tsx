import { map } from 'rxjs';

import { percent, Responsive, type UiChild } from 'gesso-core';
import { ScrollArea } from 'gesso-components';
import type { Inputs } from 'gesso-framework';

import { TextLink } from './TextLink';

/**
 * Harbor before a person is signed in: its name, the screen's one big
 * line and a line under it, then the form. It fills a phone, and is a
 * card in the middle from a tablet up. `question` and `link` are the
 * other way to go, at the foot: "New to Harbor?" and Create an account.
 */
export function AuthLayout(inputs: Inputs<{ title: string; subtitle: string; question?: string; link?: string; children?: UiChild }>): UiChild {
  const content = () => (
    <column gap={24}>
      <row gap={8} y="center">
        <box width={32} height={32} borderRadius="small" x="center" y="center" backgroundColor="primary">
          <text text="H" textStyle="title" color="background" />
        </box>
        <text text="Harbor" textStyle="title" />
      </row>
      <column gap={8}>
        <text text={inputs.title} textStyle="display" role="heading" />
        <text text={inputs.subtitle} textStyle="bodyLarge" color="textMuted" textWrap="break-word" />
      </column>
      {inputs.children.pipe(map(child => child ?? []))}
      {inputs.link.pipe(
        map(link =>
          link === undefined
            ? []
            : [
                <row key="foot" gap={4} x="center" y="center">
                  {inputs.question.pipe(
                    map(question => (question === undefined ? [] : [<text key="question" text={question} textStyle="body" color="textMuted" textWrap="none" />]))
                  )}
                  <TextLink label={link} />
                </row>
              ]
        )
      )}
    </column>
  );
  return Responsive({ at: [600], as: 'box', width: percent(100), height: percent(100) }, size =>
    size.width >= 600 ? (
      <column width={percent(100)} height={percent(100)} backgroundColor="surface">
        <ScrollArea width={percent(100)} flex={1} minHeight={0} padding={32}>
          {/* As tall as the screen inside the padding, so the card is in the middle, and scrolls when it is taller. */}
          <column width={percent(100)} minHeight={size.height - 64} x="center" y="center">
            <column width={400} padding={32} borderRadius="large" borderWidth={1} borderColor="border" backgroundColor="background" boxShadows="small">
              {content()}
            </column>
          </column>
        </ScrollArea>
      </column>
    ) : (
      <column width={percent(100)} height={percent(100)} backgroundColor="background">
        <ScrollArea width={percent(100)} flex={1} minHeight={0} padding={24}>
          <column width={percent(100)} paddingTop={32}>
            {content()}
          </column>
        </ScrollArea>
      </column>
    )
  );
}
