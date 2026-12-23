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

/** 잉크 · 종이 · 유리 */
export function followTheme(): void;
export function foldOnScroll(hero: HTMLElement): () => void;
export function roll(el: HTMLElement, to: number, format?: (n: number) => string): void;
export interface BarsProps { values: number[]; now?: number; ticks?: Record<number, string>; label?: string; text?: (i: number) => string; onPick?: (i: number, done: boolean) => void }
export function bars(el: HTMLElement, props: BarsProps): { mark(i: number | null): void };
/** bodyHtml에 사용자가 적은 글을 넣을 때는 esc()로 감쌀 것 */
export function sheet(title: string, bodyHtml: string): HTMLElement;
export function closeSheet(): void;
export function toast(message: string, undo?: () => void): void;
export function menu(button: HTMLElement, items: [key: string, name: string, side?: string][], current: string, onPick: (key: string) => void): void;
export function appFeel(): void;
export function esc(text: string): string;
