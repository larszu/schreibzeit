/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare const __APP_VERSION__: string;

interface Window {
  schreibzeit?: {
    updatePruefen(): Promise<string>;
    autoPruefen(): Promise<boolean>;
    setzeAutoPruefen(wert: boolean): Promise<void>;
    istDesktop: boolean;
    plattform: string;
    print?: () => Promise<boolean>;
    printToPDF?: () => Promise<boolean>;
  };
  /** Local Font Access API (Chromium/Electron) – installierte Schriften lesen. */
  queryLocalFonts?: () => Promise<{ family: string; fullName: string; postscriptName: string }[]>;
}

declare module 'hyphen/de' {
  export function hyphenateSync(text: string, options?: { hyphenChar?: string }): string;
  export function hyphenate(text: string, options?: { hyphenChar?: string }): Promise<string>;
}
