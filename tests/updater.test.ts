import { describe, expect, it } from 'vitest';
import {
  RELEASE_SEITE,
  alsText,
  einstellungen,
  erstelleUpdater,
  installArt,
} from '../electron/updater.cjs';

function aufbau({
  platform = 'win32',
  portable = false,
  antworten = [] as number[],
  verfuegbar = true,
  pruefFehler = false,
  ladeFehler = false,
  haengt = false,
} = {}) {
  const schritte: string[] = [];
  const dialoge: { message: string; detail?: string; buttons: string[] }[] = [];
  // wie CancellationToken aus electron-updater: hängt am Ergebnis der Suche
  const abbruch = {
    cancelled: false,
    beiAbbruch: undefined as (() => void) | undefined,
    cancel() {
      this.cancelled = true;
      this.beiAbbruch?.();
    },
  };
  const anteile: number[] = [];
  const horcher: Record<string, (p: { percent: number }) => void> = {};
  const autoUpdater = {
    autoDownload: true,
    autoInstallOnAppQuit: true,
    on: (name: string, f: (p: { percent: number }) => void) => void (horcher[name] = f),
    async checkForUpdates() {
      schritte.push('pruefen');
      if (pruefFehler) throw new Error('offline');
      return {
        isUpdateAvailable: verfuegbar,
        cancellationToken: verfuegbar ? abbruch : undefined,
        updateInfo: { version: '2.0.0', releaseDate: '2027-01-02T10:00:00Z', releaseNotes: '<p>Neu</p>' },
      };
    },
    async downloadUpdate(token?: typeof abbruch) {
      schritte.push('laden');
      if (ladeFehler) throw new Error('sha512 mismatch');
      if (haengt) await new Promise((_, nein) => (token!.beiAbbruch = () => nein(new Error('cancelled'))));
    },
    quitAndInstall: () => schritte.push('installieren'),
  };
  const updater = erstelleUpdater({
    autoUpdater,
    fortschritt: (a) => anteile.push(a),
    frage: async (o) => {
      dialoge.push(o);
      return antworten.shift() ?? 1;
    },
    oeffne: (url) => schritte.push(url),
    version: '1.0.0',
    platform,
    arch: 'x64',
    portable,
  });
  return { updater, autoUpdater, schritte, dialoge, anteile, horcher };
}

describe('Update-Ablauf', () => {
  it('lädt und installiert nie von selbst', async () => {
    const { updater, autoUpdater, schritte, dialoge } = aufbau();
    expect(await updater.pruefen()).toBe('spaeter');
    expect(autoUpdater.autoDownload).toBe(false);
    expect(autoUpdater.autoInstallOnAppQuit).toBe(false);
    expect(schritte).toEqual(['pruefen']);
    expect(dialoge[0].detail).toContain('2027-01-02');
    expect(dialoge[0].detail).toContain('Neu');
    expect(dialoge[0].detail).toContain('Windows x64');
  });

  it('installiert erst nach zweiter Zustimmung', async () => {
    const nurLaden = aufbau({ antworten: [0, 1] });
    expect(await nurLaden.updater.pruefen()).toBe('geladen');
    expect(nurLaden.schritte).toEqual(['pruefen', 'laden']);

    const alles = aufbau({ antworten: [0, 0] });
    expect(await alles.updater.pruefen()).toBe('installiert');
    expect(alles.schritte).toEqual(['pruefen', 'laden', 'installieren']);
  });

  it('schickt portable und macOS auf die Release-Seite, ohne zu laden', async () => {
    for (const o of [{ portable: true }, { platform: 'darwin' }]) {
      const { updater, schritte } = aufbau({ ...o, antworten: [0] });
      expect(await updater.pruefen()).toBe('release-seite');
      expect(schritte).toEqual(['pruefen', RELEASE_SEITE]);
    }
  });

  it('bleibt beim Start offline oder ohne Neues still', async () => {
    for (const o of [{ pruefFehler: true }, { verfuegbar: false }]) {
      const { updater, dialoge } = aufbau(o);
      await updater.pruefen();
      expect(dialoge).toHaveLength(0);
      await updater.pruefen({ manuell: true });
      expect(dialoge).toHaveLength(1);
    }
  });

  it('verwirft einen fehlerhaften Download ohne Installation', async () => {
    const { updater, schritte, dialoge } = aufbau({ ladeFehler: true, antworten: [0, 1] });
    expect(await updater.pruefen()).toBe('fehler');
    expect(schritte).toEqual(['pruefen', 'laden']);
    expect(dialoge[1].detail).toContain('1.0.0');
  });

  it('zeigt den laufenden Download und bricht ihn auf Wunsch ab', async () => {
    const { updater, dialoge, anteile, horcher } = aufbau({ haengt: true, antworten: [0, 1, 0, 1] });
    const lauf = updater.pruefen();
    await new Promise((r) => setTimeout(r));
    horcher['download-progress']({ percent: 42.5 });
    expect(anteile).toEqual([2, 0.425]);
    expect(await updater.pruefen({ manuell: true })).toBe('laedt');
    expect(dialoge[1].message).toContain('42 %');
    await updater.pruefen({ manuell: true });
    expect(await lauf).toBe('abgebrochen');
    expect(anteile.at(-1)).toBe(-1);
    expect(dialoge).toHaveLength(3);
    expect(await updater.pruefen()).toBe('spaeter');
  });

  it('antwortet auch, wenn die Suche von Hand in die beim Start fällt', async () => {
    const { updater, dialoge } = aufbau({ verfuegbar: false });
    const start = updater.pruefen();
    await updater.pruefen({ manuell: true });
    await start;
    expect(dialoge).toHaveLength(1);
  });

  it('kennt je Plattform den Weg', () => {
    expect(installArt({ platform: 'win32', portable: false })).toBe('selbst');
    expect(installArt({ platform: 'win32', portable: true })).toBe('manuell');
    expect(installArt({ platform: 'darwin', portable: false })).toBe('manuell');
    expect(installArt({ platform: 'linux', portable: false })).toBe('keine');
  });

  it('macht aus Release-Notizen reinen Text', () => {
    expect(alsText('<ul><li>A &amp; B</li></ul>')).toBe('- A & B');
    expect(alsText(null)).toBe('');
  });

  it('prüft ohne gespeicherte Wahl automatisch und merkt sich das Abwählen', async () => {
    const os = await import('node:os');
    const fs = await import('node:fs');
    const ordner = fs.mkdtempSync(`${os.tmpdir()}/sz-update-`);
    const e = einstellungen(`${ordner}/update.json`);
    expect(e.autoPruefen()).toBe(true);
    e.setzeAutoPruefen(false);
    expect(e.autoPruefen()).toBe(false);
    fs.rmSync(ordner, { recursive: true });
  });
});
