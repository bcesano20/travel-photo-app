export const ACCESS_TOKEN_KEY = "trip_gallery_access_token";
export const REFRESH_TOKEN_KEY = "trip_gallery_refresh_token";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: "Invalid email or password.",
  INCORRECT_CREDENTIALS_ES: "Email o contraseña incorrectos.",
  FIELD_REQUIRED: "Este campo es obligatorio.",
  EMAIL_FORMAT_INVALID: "Ingresá un email válido.",
  ALBUMS_NOT_LOAD: "No se pudieron cargar los álbumes.",
  ALBUM_NOT_CREATED: "No se pudo crear el álbum.",
  ALBUM_NOT_UPDATED: "No se pudo actualizar el álbum.",
  ALBUM_NOT_DELETED: "No se pudo eliminar el álbum.",
  MEDIA_NOT_DELETED: "No se pudo quitar el archivo del álbum.",
  END_DATE_BEFORE_START_DATE: "La fecha de fin no puede ser anterior a la fecha de inicio.",
};

export const REGEXP = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export const API_ENDPOINT_URL = {
  REFRESH: "api/auth/token/refresh/",
  ALBUMS_API: "api/albums/",
  SHARE_LINKS_API: "api/share-links/",
  MEDIA_API: "api/media/",
  PRESIGNED_UPLOAD_API: "api/media/presigned-upload/",
  PUBLIC_ALBUM_API: "api/public/albums/",
};

export const QUERY_STALE_TIME_MS = 10 * 60 * 1000; // how long cached data is reused without refetching. Reusing it keeps the same URLs, so the browser's image cache works across visits.
export const QUERY_GC_TIME_MS = 14 * 60 * 1000; // how long unused data is kept at all. It must stay below the URL lifetime, otherwise a stale cache could show images with expired URLs.

// How often an album is refetched while some of its files are still processing.
export const PENDING_MEDIA_POLL_INTERVAL_MS = 3000;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  ADMIN: "/admin",
  ALBUM: "/admin/albums",
};
