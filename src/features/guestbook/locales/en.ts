import type { GuestbookLocale } from "./es";

export const guestbookLocaleEn: GuestbookLocale = {
  header: {
    title: "Guestbook",
    subtitle: "Broadcast a message to the public system terminal.",
    activeProtocol: "Active Protocol",
    turretStatus: "Turret Online",
    sysStatus: "Aperture Science",
  },
  feed: {
    offlineWarning: "Offline Mode · Displaying cached records",
    terminalStatus: "Terminal Online",
    recordsCount: "records",
    authRequired: "Identified access required to broadcast a message. Please sign in above with GitHub or Google.",
    emptyFeed: "No transmissions or notes recorded yet.",
    inputPlaceholder: "Write your broadcast here (max 300 characters)...",
    submitButton: "Broadcast Note",
    submittingButton: "Broadcasting...",
    deleteConfirmation: "Are you sure you want to delete this note?",
    loginWithGithub: "Sign in with GitHub",
    loginWithGoogle: "Sign in with Google",
  },
};

