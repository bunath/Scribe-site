import type { Dictionary } from "@/i18n/dictionaries/fr";

export const GITHUB_REPO = "https://github.com/bunath/Scribe";
export const RELEASES_URL = "https://github.com/bunath/Scribe/releases";
export const LATEST_RELEASE_URL = "https://github.com/bunath/Scribe/releases/tag/v1.1.0";
export const CURRENT_VERSION = "1.1.0";

const latestDownload = (file: string) =>
  `https://github.com/bunath/Scribe/releases/latest/download/${file}`;

export type DownloadFile = {
  label: string;
  fileName: string;
  size: string;
  href: string;
  note?: string;
};

export type DownloadPlatform = {
  id: string;
  name: string;
  description: string;
  icon: "windows" | "apple" | "linux";
  files: DownloadFile[];
};

// Fichiers identiques pour les deux langues : seuls les libellés,
// descriptions et notes sont traduits.
const FILES: { fileName: string; size: string }[][] = [
  [{ fileName: "Martinews.Scribe_1.1.0_x64-setup.exe", size: "31,5 Mo" }],
  [
    { fileName: "Martinews.Scribe_1.1.0_universal.dmg", size: "64,6 Mo" },
    { fileName: "Martinews.Scribe_universal.app.tar.gz", size: "64,8 Mo" },
  ],
  [
    { fileName: "Martinews.Scribe_1.1.0_amd64.deb", size: "33,1 Mo" },
    { fileName: "Martinews.Scribe_1.1.0_amd64.AppImage", size: "107,9 Mo" },
  ],
];

export function getDownloadPlatforms(t: Dictionary["downloads"]): DownloadPlatform[] {
  const texts = [t.windows, t.macos, t.linux];
  const icons: DownloadPlatform["icon"][] = ["windows", "apple", "linux"];
  const ids = ["windows", "macos", "linux"];
  return texts.map((text, index) => ({
    id: ids[index],
    name: text.name,
    description: text.description,
    icon: icons[index],
    files: text.files.map((file, fileIndex) => {
      const base = FILES[index][fileIndex];
      const note = "note" in file ? (file as { note?: string }).note : undefined;
      return {
        fileName: base.fileName,
        size: base.size,
        href: latestDownload(base.fileName),
        label: file.label,
        note,
      };
    }),
  }));
}
