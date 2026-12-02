/**
 * D-ID Interactive Agent Configuration
 * 
 * Official Documentation: https://docs.d-id.com/docs/embed-quickstart
 */

export interface DIDAgentConfig {
  agentId: string;
  clientKey: string;
  mode: 'fabio' | 'full';
  name?: string;
  monitor?: boolean;
  lightMode?: boolean;
  orientation?: 'horizontal' | 'vertical';
  position?: 'right' | 'left';
  openMode?: 'expanded' | 'compact';
  targetId?: string;
}

export const getDIDConfig = (): DIDAgentConfig => {
  const envAgentId = (import.meta.env.VITE_DID_AGENT_ID || '').trim();
  const envClientKey = (import.meta.env.VITE_DID_CLIENT_KEY || '').trim();
  const envMode = (import.meta.env.VITE_DID_MODE || 'fabio').trim().toLowerCase() as 'fabio' | 'full';
  const envMonitor = import.meta.env.VITE_DID_MONITOR !== 'false';
  const envLightMode = import.meta.env.VITE_DID_LIGHT_MODE === 'true';
  const envOrientation = (import.meta.env.VITE_DID_ORIENTATION || 'horizontal').trim().toLowerCase() as 'horizontal' | 'vertical';
  const envPosition = (import.meta.env.VITE_DID_POSITION || 'right').trim().toLowerCase() as 'right' | 'left';
  const envOpenMode = (import.meta.env.VITE_DID_OPEN_MODE || 'expanded').trim().toLowerCase() as 'expanded' | 'compact';

  return {
    agentId: envAgentId || 'v2_agt_jFQSjdU5',
    clientKey: envClientKey || 'ck_2Wyc9Xv7GtZ4SJ2swDOt0',
    mode: envMode === 'full' ? 'full' : 'fabio',
    name: 'did-agent',
    monitor: envMonitor,
    lightMode: envLightMode,
    orientation: envOrientation,
    position: envPosition,
    openMode: envOpenMode,
    targetId: 'did-agent-container',
  };
};

export const isDIDConfigured = (config: DIDAgentConfig = getDIDConfig()): boolean => {
  return Boolean(
    config.agentId &&
    config.clientKey &&
    config.agentId.startsWith('v2_agt_') &&
    config.clientKey.startsWith('ck_')
  );
};
