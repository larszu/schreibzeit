export const RELEASE_SEITE: string;
export function installArt(o: { platform: string; portable: boolean }): 'selbst' | 'manuell' | 'keine';
export function alsText(notizen: unknown): string;
export function einstellungen(datei: string): {
  autoPruefen(): boolean;
  setzeAutoPruefen(wert: boolean): void;
};
export function erstelleUpdater(o: {
  autoUpdater: unknown;
  fortschritt?: (anteil: number) => void;
  frage: (o: { type: string; message: string; detail?: string; buttons: string[]; defaultId?: number }) => Promise<number>;
  oeffne: (url: string) => unknown;
  version: string;
  platform: string;
  arch: string;
  portable: boolean;
}): { pruefen(o?: { manuell?: boolean }): Promise<string> };
