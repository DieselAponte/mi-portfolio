export const guestbookLocaleEs = {
  header: {
    title: "Libro de Visitas",
    subtitle: "Transmite un mensaje en la terminal pública del sistema.",
    activeProtocol: "Protocolo Activo",
    turretStatus: "Torreta Activa",
    sysStatus: "Aperture Science",
  },
  feed: {
    offlineWarning: "Modo sin conexión · Desplegando registros en caché",
    terminalStatus: "Terminal en línea",
    recordsCount: "registros",
    authRequired: "Acceso identificado requerido para transmitir un mensaje. Inicia sesión arriba con GitHub o Google.",
    emptyFeed: "No hay notas o transmisiones registradas aún.",
    inputPlaceholder: "Escribe tu transmisión aquí (máx. 300 caracteres)...",
    submitButton: "Transmitir Nota",
    submittingButton: "Transmitiendo...",
    deleteConfirmation: "¿Estás seguro de eliminar esta nota?",
    loginWithGithub: "Iniciar con GitHub",
    loginWithGoogle: "Iniciar con Google",
  },
};

export type GuestbookLocale = typeof guestbookLocaleEs;

