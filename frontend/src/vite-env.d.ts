/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DID_AGENT_ID?: string;
  readonly VITE_DID_CLIENT_KEY?: string;
  readonly VITE_DID_MODE?: string;
  readonly VITE_DID_MONITOR?: string;
  readonly VITE_DID_LIGHT_MODE?: string;
  readonly VITE_DID_ORIENTATION?: string;
  readonly VITE_DID_POSITION?: string;
  readonly VITE_DID_OPEN_MODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
