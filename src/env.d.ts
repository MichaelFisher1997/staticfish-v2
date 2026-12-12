/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_CHATTYBOX_KEY?: string;
}

interface Window {
  ChattyBox?: {
    setTheme?: (theme: "light" | "dark" | null) => boolean;
  };
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    cspNonce: string;
    runtime?: {
      env: {
        RESEND_API_KEY?: string;
        TO_EMAIL?: string;
        FROM_EMAIL?: string;
        TURNSTILE_SECRET_KEY?: string;
        PUBLIC_CAPTCHA_ENABLED?: string;
        PUBLIC_SANITY_PROJECT_ID?: string;
        PUBLIC_SANITY_DATASET?: string;
        PUBLIC_TURNSTILE_SITE_KEY?: string;
      };
    };
  }

  interface Platform {
    env: {
      RESEND_API_KEY: string;
      TO_EMAIL: string;
      FROM_EMAIL: string;
      TURNSTILE_SECRET_KEY: string;
      PUBLIC_CAPTCHA_ENABLED: string;
      PUBLIC_SANITY_PROJECT_ID: string;
      PUBLIC_SANITY_DATASET: string;
      PUBLIC_TURNSTILE_SITE_KEY: string;
    };
    context: {
      waitUntil(promise: Promise<any>): void;
    };
    caches: CacheStorage & { default: Cache };
  }
}
