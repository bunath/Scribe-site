import type { Dictionary } from "./fr";

const dictionary: Dictionary = {
  meta: {
    homeTitle: "Martinews Scribe — Write, correct, share",
    homeDescription:
      "Martinews Scribe, the writing space linked to Presence: write, correct and share, for Windows, macOS and Linux.",
    downloadTitle: "Download Scribe",
    downloadDescription: "Download Martinews Scribe {version} for Windows, macOS or Linux.",
    blogTitle: "Scribe Blog",
    blogDescription: "Martinews Scribe news: releases, guides and discoveries.",
    releaseTitle: "Release notes {tag}",
    releaseDescription: "What changes in Martinews Scribe version {tag}.",
  },
  nav: {
    label: "Main navigation",
    tagline: "Write, correct, share",
    home: "Home",
    download: "Download",
    blog: "Blog",
    downloadApp: "Download the app",
    github: "GitHub",
    viewOnGithub: "View on GitHub",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    theme: "Theme",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },
  hero: {
    kicker: "Write, create and collaborate",
    titleLine1: "Write, correct,",
    titleLine2: "share",
    subtitle:
      "The writing space linked to Presence: a private folder per person, a shared common folder, and the teacher's corrections, on Windows, macOS and Linux.",
    discover: "Discover Scribe",
    downloadApp: "Download the app",
    versionAvailable: "Version {version} available — Windows, macOS and Linux",
    scrollToContent: "Scroll down",
    openSource: "Open source desktop application",
  },
  features: {
    kicker: "Features",
    title: "Everything to write, correct and share",
    intro: "Scribe brings writing, correcting and sharing together in a single space.",
    pillars: [
      {
        title: "Write with WordScribe",
        text: "Native documents, DOCX import, DOCX and PDF export, automatic saving and version history.",
      },
      {
        title: "Correct without getting lost",
        text: "Send work to the teacher for correction, a lease-based editing lock and conditional saving to avoid overwrites.",
      },
      {
        title: "Share in one gesture",
        text: "A collaborative common folder per class, targeted sharing and a delivery receipt at the end of each download.",
      },
    ],
    more: [
      {
        title: "Download without fear",
        text: "Files up to 110 GB, downloaded in 4 MB chunks with resume at the same spot after a cut.",
      },
      {
        title: "One account per person",
        text: "Linked to Presence: one account per person on the roll, one private folder per person.",
      },
      {
        title: "Always up to date",
        text: "Signed automatic updates via GitHub Releases, for Windows, macOS and Linux.",
      },
    ],
  },
  stories: {
    kicker: "Three gestures",
    title: "A single space for all the work",
    ariaLabel: "Write, correct, share",
    choosePanel: "Choose a panel",
    previous: "Previous panel",
    next: "Next panel",
    correctionRequest: "“Rephrase this paragraph”",
    correctionRequestText: "The teacher's correction, right on the document.",
    correctionDone: "Paragraph rephrased ✓",
    correctionDoneText: "The correction is applied, the history keeps the original.",
    shareRows: [
      { name: "Common folder", meta: "Whole class · 24 documents" },
      { name: "Shared with me", meta: "3 documents · read" },
    ],
    slides: [
      {
        title: "Write",
        text: "WordScribe is made for writing for a long time without fighting the tool: the document saves itself and its history is always there.",
        bullets: [
          "Native documents, DOCX import, DOCX and PDF export",
          "Automatic saving and version history",
          "PDF, audio and video previews inside the app",
        ],
      },
      {
        title: "Correct",
        text: "The text goes to the teacher in one gesture, and nobody overwrites anyone else's work: only one author edits at a time.",
        bullets: [
          "Send for correction to the teacher",
          "Lease-based editing lock: you see who is editing",
          "Saving tied to the loaded version",
        ],
      },
      {
        title: "Share",
        text: "The common folder brings together the whole class's documents, and every share knows who can see it — with a delivery receipt at the end of the download.",
        bullets: [
          "Collaborative common folder per class",
          "Targeted sharing, read or edit",
          "Delivery receipt at the end of a download",
        ],
      },
    ],
  },
  howItWorks: {
    kicker: "How it works",
    title: "Scribe in 3 gestures",
    steps: [
      {
        title: "The teacher creates the accounts",
        text: "From Presence, the teacher creates the accounts for the class roll. Everyone gets a code and chooses their password on first sign-in.",
      },
      {
        title: "Everyone writes in their folder",
        text: "Each person has a private folder. They write with WordScribe, import their DOCX files and find their history.",
      },
      {
        title: "Correction and sharing",
        text: "The text is sent to the teacher for correction, and shared documents join the class's common folder.",
      },
    ],
  },
  whatsNew: {
    badge: "What's new",
    title: "Scribe {version} is available",
    news: [
      "Settings: change your password, check for updates and read the release notes.",
      "Disk-streamed downloads with resume, up to 110 GB, in 4 MB chunks.",
      "No more native popups: every confirmation goes through built-in windows.",
      "Video splash screen when the desktop app starts.",
      "Errors in plain simple language, sizes shown in GB, polished Corrections and Admin screens.",
    ],
    download: "Download {version}",
    readNotes: "Read the 1.1.0 notes",
  },
  blogTeaser: {
    kicker: "Blog",
    title: "The latest Scribe news",
    viewAll: "See all articles →",
  },
  downloadCta: {
    title: "Ready to write?",
    text: "Download Scribe {version} for Windows, macOS or Linux. Free, and updated automatically.",
    button: "Download Scribe",
  },
  footer: {
    sloganLine1: "Write, correct,",
    sloganLine2: "share",
    tagline:
      "The writing space linked to Presence, for Windows, macOS and Linux. Open source desktop application.",
    versionLine: "Version {version} — write, correct and share, for Windows, macOS and Linux.",
    navLabel: "Footer links",
    site: "Site",
    project: "Project",
    home: "Home",
    download: "Download",
    blog: "Blog",
    version: "Version {version}",
    bottom: "Martinews Scribe — made to write, correct and share.",
  },
  downloadPage: {
    kicker: "Download",
    title: "Download Scribe {version}",
    subtitle:
      "Choose your system: the installer takes care of the rest, and the next updates will arrive automatically.",
    updatesTitle: "Signed automatic updates",
    updatesText:
      "Once Scribe is installed, the app checks for updates and offers you the new versions. Every version is signed: the app refuses any update whose signature does not match the project's official key.",
    allVersions: "All versions on GitHub →",
    helpKicker: "Need help?",
    helpTitle: "A problem with the installation?",
    helpText:
      "The project repository holds the documentation, the release notes and the tracking of known issues. Updates can also be checked from the app's Settings.",
    viewRepo: "View the GitHub repository",
  },
  downloads: {
    windows: {
      name: "Windows",
      description: "Installer for Windows 10 and 11 (64-bit).",
      files: [{ label: ".exe installer" }],
    },
    macos: {
      name: "macOS",
      description:
        "Universal disk image, Apple Silicon and Intel. The .app archive is the app alone: unzip it and drag it into Applications.",
      files: [
        { label: ".dmg installer — recommended" },
        {
          label: "Standalone .app",
          note: "Unzip it, then drag the app into the Applications folder.",
        },
      ],
    },
    linux: {
      name: "Linux",
      description: "Debian package or AppImage, 64-bit.",
      files: [{ label: ".deb package" }, { label: "AppImage" }],
    },
  },
  blogPage: {
    kicker: "Blog",
    title: "Scribe news",
    subtitle: "Releases, guides and discoveries: what changes in Scribe and how to make the most of it.",
    articlesTitle: "Articles",
    articlesText: "Guides and walkthroughs to use Scribe well, written in English.",
    releasesTitle: "Release notes",
    releasesText: "The notes for each Scribe version, published automatically from GitHub.",
    readArticle: "Read the article →",
  },
  articlePage: {
    breadcrumbLabel: "Breadcrumb",
    allArticles: "← All articles",
    download: "Download Scribe →",
    readAlso: "Read also",
  },
  releasePage: {
    breadcrumbLabel: "Breadcrumb",
    allReleases: "← All release notes",
    download: "Download Scribe →",
  },
  releases: {
    loading: "Loading release notes",
    failed: "The release notes could not be loaded from GitHub.",
    viewReleases: "View the releases on GitHub →",
    empty: "No release notes published yet.",
    readNotes: "Read the release notes →",
    versionLabel: "Version {tag}",
    noNotes: "No notes written for this version.",
    downloadVersion: "Download this version",
    viewRelease: "View the release on GitHub",
    notesLabel: "Release notes",
    fallbackExcerpt: "Scribe release notes.",
  },
};

export default dictionary;
