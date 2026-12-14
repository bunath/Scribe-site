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

export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    id: "windows",
    name: "Windows",
    description: "Installeur pour Windows 10 et 11 (64 bits).",
    icon: "windows",
    files: [
      {
        label: "Installeur .exe",
        fileName: "Martinews.Scribe_1.1.0_x64-setup.exe",
        size: "31,5 Mo",
        href: latestDownload("Martinews.Scribe_1.1.0_x64-setup.exe"),
      },
    ],
  },
  {
    id: "macos",
    name: "macOS",
    description: "Image disque universelle, Apple Silicon et Intel. L'archive .app est l'application seule, à dézipper et glisser dans Applications.",
    icon: "apple",
    files: [
      {
        label: "Installeur .dmg — recommandé",
        fileName: "Martinews.Scribe_1.1.0_universal.dmg",
        size: "64,6 Mo",
        href: latestDownload("Martinews.Scribe_1.1.0_universal.dmg"),
      },
      {
        label: "Application .app seule",
        fileName: "Martinews.Scribe_universal.app.tar.gz",
        size: "64,8 Mo",
        href: latestDownload("Martinews.Scribe_universal.app.tar.gz"),
        note: "À dézipper, puis glisser l'application dans le dossier Applications.",
      },
    ],
  },
  {
    id: "linux",
    name: "Linux",
    description: "Paquet Debian ou AppImage, 64 bits.",
    icon: "linux",
    files: [
      {
        label: "Paquet .deb",
        fileName: "Martinews.Scribe_1.1.0_amd64.deb",
        size: "33,1 Mo",
        href: latestDownload("Martinews.Scribe_1.1.0_amd64.deb"),
      },
      {
        label: "AppImage",
        fileName: "Martinews.Scribe_1.1.0_amd64.AppImage",
        size: "107,9 Mo",
        href: latestDownload("Martinews.Scribe_1.1.0_amd64.AppImage"),
      },
    ],
  },
];
