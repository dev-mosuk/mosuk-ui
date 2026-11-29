import classNames from 'classnames';

export function tableClassName(
  className: string | undefined,
  ...tokens: Array<string | undefined | false>
): string;
export function tableClassName<State>(
  className: string | ((state: State) => string) | undefined,
  ...tokens: Array<string | undefined | false>
): string | ((state: State) => string);
export function tableClassName<State>(
  className: string | ((state: State) => string) | undefined,
  ...tokens: Array<string | undefined | false>
) {
  if (typeof className === 'function') {
    return (state: State) => classNames(...tokens, className(state));
  }

  return classNames(...tokens, className);
}
