/** window.LiquidGlass — 라이브러리 없이 쓰는 유리 조작 요소 */
export type Item = [key: string, labelHtml: string];
export function segmented(el: HTMLElement, items: Item[], current: string, onPick: (key: string) => void): HTMLElement;
export function tabBar(el: HTMLElement, items: Item[], current: string, onPick: (key: string) => void): HTMLElement;
export function shrinkOnScroll(nav: HTMLElement): void;
export function holdShrink(nav: HTMLElement, ms?: number): void;
export function toggle(btn: HTMLButtonElement, on: boolean, onChange?: (on: boolean) => void): void;
export function chips(el: HTMLElement, items: [string, string][], current: string, onPick?: (key: string) => void): void;
export interface PullToSyncProps { onSync: () => Promise<boolean | void>; canStart?: () => boolean; ignore?: string }
export function pullToSync(options: PullToSyncProps): HTMLElement;
export function smoothHeight(el: HTMLElement, change: () => void): void;
export function slideShow(el: HTMLElement, show: boolean, done?: () => void): void;
