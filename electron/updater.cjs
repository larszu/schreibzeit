// Update-Ablauf der Desktop-App: Prüfen, Laden und Installieren sind drei
// getrennte Schritte, jeder erst nach Zustimmung. Ohne Electron testbar, weil
// Updater, Dialoge und Speicher hereingereicht werden.
//
// Selbst installieren kann nur die Windows-Setup-Version. Portable und macOS
// (nicht signiert) werden auf die Release-Seite geschickt; Linux-Pakete werden
// nicht veröffentlicht.
const fs = require('node:fs');

const RELEASE_SEITE = 'https://github.com/larszu/schreibzeit/releases/latest';

function installArt({ platform, portable }) {
  if (platform === 'win32') return portable ? 'manuell' : 'selbst';
  if (platform === 'darwin') return 'manuell';
  return 'keine';
}

// Release-Notizen kommen als HTML (oder Liste) und landen in einem Textdialog.
function alsText(notizen) {
  const roh = Array.isArray(notizen) ? notizen.map((n) => n.note || '').join('\n') : notizen || '';
  const text = String(roh)
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<\/(p|li|h\d|ul|ol)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return text.length > 1200 ? `${text.slice(0, 1200)} …` : text;
}

function einstellungen(datei) {
  return {
    autoPruefen() {
      try {
        return JSON.parse(fs.readFileSync(datei, 'utf8')).autoPruefen !== false;
      } catch {
        return true;
      }
    },
    setzeAutoPruefen(wert) {
      fs.writeFileSync(datei, JSON.stringify({ autoPruefen: !!wert }));
    },
  };
}

function erstelleUpdater({ autoUpdater, frage, oeffne, version, platform, arch, portable }) {
  const art = installArt({ platform, portable });
  let laeuft = false;

  if (autoUpdater) {
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = false;
    autoUpdater.allowPrerelease = false;
    autoUpdater.allowDowngrade = false;
    // Ohne Zuhörer beendet ein 'error'-Ereignis den Hauptprozess.
    autoUpdater.on('error', () => {});
  }

  async function fehler(message, detail) {
    const wahl = await frage({
      type: 'warning',
      message,
      detail: `${detail}\n\nDie installierte Version ${version} läuft unverändert weiter.`,
      buttons: ['Release-Seite öffnen', 'Schließen'],
    });
    if (wahl === 0) await oeffne(RELEASE_SEITE);
  }

  async function ablauf(manuell) {
    if (!autoUpdater || art === 'keine') {
      if (!manuell) return 'keine';
      await fehler('Hier gibt es keine Update-Prüfung.', 'Neue Versionen stehen auf der Release-Seite.');
      return 'keine';
    }

    let ergebnis;
    try {
      ergebnis = await autoUpdater.checkForUpdates();
    } catch {
      if (manuell) await fehler('Die Prüfung hat nicht geklappt.', 'Besteht eine Internetverbindung?');
      return 'fehler';
    }
    if (!ergebnis?.isUpdateAvailable) {
      if (manuell) {
        await frage({ type: 'info', message: `Schreibzeit ${version} ist aktuell.`, buttons: ['OK'] });
      }
      return 'aktuell';
    }

    const info = ergebnis.updateInfo;
    const details = [
      `Installiert: ${version}`,
      `Kanal: stabil · ${platform === 'darwin' ? 'macOS' : 'Windows'} ${arch}${portable ? ' (portable)' : ''}`,
      info.releaseDate ? `Veröffentlicht: ${String(info.releaseDate).slice(0, 10)}` : '',
      alsText(info.releaseNotes),
      art === 'manuell' ? 'Diese Ausgabe wird von Hand ersetzt: neue Datei laden, alte austauschen.' : '',
    ]
      .filter(Boolean)
      .join('\n\n');
    const wahl = await frage({
      type: 'info',
      message: `Version ${info.version} ist verfügbar.`,
      detail: details,
      buttons: [art === 'selbst' ? 'Herunterladen' : 'Release-Seite öffnen', 'Später'],
    });
    if (wahl !== 0) return 'spaeter';
    if (art === 'manuell') {
      await oeffne(RELEASE_SEITE);
      return 'release-seite';
    }

    try {
      await autoUpdater.downloadUpdate();
    } catch {
      await fehler('Der Download hat nicht geklappt.', 'Unvollständige oder veränderte Dateien werden verworfen.');
      return 'fehler';
    }
    const neustart = await frage({
      type: 'question',
      message: `Version ${info.version} ist geladen.`,
      detail:
        'Zum Installieren startet Schreibzeit neu. Gespeicherte Kinder, Wörter und Texte bleiben erhalten; ' +
        'noch nicht gespeicherte Eingaben gehen verloren.',
      buttons: ['Jetzt neu starten', 'Später'],
    });
    if (neustart !== 0) return 'geladen';
    autoUpdater.quitAndInstall();
    return 'installiert';
  }

  return {
    async pruefen({ manuell = false } = {}) {
      if (laeuft) return 'laeuft';
      laeuft = true;
      try {
        return await ablauf(manuell);
      } finally {
        laeuft = false;
      }
    },
  };
}

module.exports = { erstelleUpdater, einstellungen, installArt, alsText, RELEASE_SEITE };
