import { KeyboardVariant } from '@/components/keyboard/.partials/enums/component.enums';

export type KeyboardSymbolName =
  | 'command'
  | 'shift'
  | 'ctrl'
  | 'option'
  | 'enter'
  | 'delete'
  | 'escape'
  | 'tab'
  | 'capslock'
  | 'up'
  | 'right'
  | 'down'
  | 'left'
  | 'pageup'
  | 'pagedown'
  | 'home'
  | 'end'
  | 'help'
  | 'space'
  | 'fn'
  | 'win'
  | 'alt';

export const KEYBOARD_SYMBOLS_MAP: Record<KeyboardSymbolName, string> = {
  command: '⌘',
  shift: '⇧',
  ctrl: '⌃',
  option: '⌥',
  enter: '↵',
  delete: '⌫',
  escape: '⎋',
  tab: '⇥',
  capslock: '⇪',
  up: '↑',
  right: '→',
  down: '↓',
  left: '←',
  pageup: '⇞',
  pagedown: '⇟',
  home: '↖',
  end: '↘',
  help: '?',
  space: '␣',
  fn: 'Fn',
  win: '⌘',
  alt: '⌥',
};

export const KEYBOARD_SYMBOLS_LABEL_MAP: Record<KeyboardSymbolName, string> = {
  command: 'Command',
  shift: 'Shift',
  ctrl: 'Control',
  option: 'Option',
  enter: 'Enter',
  delete: 'Delete',
  escape: 'Escape',
  tab: 'Tab',
  capslock: 'Caps Lock',
  up: 'Up',
  right: 'Right',
  down: 'Down',
  left: 'Left',
  pageup: 'Page Up',
  pagedown: 'Page Down',
  home: 'Home',
  end: 'End',
  help: 'Help',
  space: 'Space',
  fn: 'Fn',
  win: 'Win',
  alt: 'Alt',
};

export const KEYBOARD_DEFAULT_AS = 'kbd' as const;
export const KEYBOARD_DEFAULT_VARIANT = KeyboardVariant.Primary;
export const KEYBOARD_SYMBOL_DEFAULT_AS = 'abbr' as const;
export const KEYBOARD_KEY_DEFAULT_AS = 'span' as const;
