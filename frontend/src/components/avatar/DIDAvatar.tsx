import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, AlertTriangle, Key, ExternalLink, RefreshCw, Volume2, ShieldCheck, CheckCircle2, Video } from 'lucide-react';
import { getDIDConfig, isDIDConfigured, DIDAgentConfig } from '../../config/didConfig';
import { useLanguage } from '../../context/LanguageContext';
import { NovaAvatar } from './NovaAvatar';

interface DIDAvatarProps {
  className?: string;
  customConfig?: Partial<DIDAgentConfig>;
  showFallbackToggle?: boolean;
}

export const DIDAvatar: React.FC<DIDAvatarProps> = ({
  className = '',
  customConfig,
  showFallbackToggle = true,
}) => {
  const { language } = useLanguage();
  const config = { ...getDIDConfig(), ...customConfig };
  const configured = isDIDConfigured(config);

  const [isLoading, setIsLoading] = useState<boolean>(configured);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showPlaceholderPreview, setShowPlaceholderPreview] = useState<boolean>(!configured);
  const [agentMounted, setAgentMounted] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const targetId = config.targetId || 'did-agent-container';

  useEffect(() => {
    if (!configured) {
      setIsLoading(false);
      setLoadError(null);
      return;
    }

    setIsLoading(true);
    setLoadError(null);

    // Global error listener for D-ID script and WebRTC exceptions
    const handleWindowError = (event: ErrorEvent) => {
      const errMsg = event.message || '';
      const source = event.filename || '';
      if (
        source.includes('d-id.com') ||
        errMsg.toLowerCase().includes('did') ||
        errMsg.toLowerCase().includes('agent') ||
        errMsg.toLowerCase().includes('client key') ||
        errMsg.toLowerCase().includes('auth') ||
        errMsg.toLowerCase().includes('target element')
      ) {
        console.error('[DIDAvatar Window Error Caught]:', event.error || errMsg);
        setLoadError(errMsg || 'An error occurred while connecting to the D-ID agent.');
        setIsLoading(false);
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason?.message || String(event.reason || '');
      if (
        reason.toLowerCase().includes('did') ||
        reason.toLowerCase().includes('agent') ||
        reason.toLowerCase().includes('client key') ||
        reason.toLowerCase().includes('credits')
      ) {
        console.error('[DIDAvatar Promise Rejection Caught]:', event.reason);
        setLoadError(reason || 'Failed to initialize D-ID agent session.');
        setIsLoading(false);
      }
    };

    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    // Check if script already exists to avoid duplicate script tags
    let script = document.querySelector('script[data-name="did-agent"]') as HTMLScriptElement | null;
    if (script && (
      script.getAttribute('data-client-key') !== config.clientKey ||
      script.getAttribute('data-agent-id') !== config.agentId
    )) {
      script.remove();
      script = null;
      document.querySelectorAll('.didagent_target, [data-testid="didagent_root"], .didagent__main__wrapper').forEach(el => el.remove());
    }
    
    if (!script) {
      script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://agent.d-id.com/v2/index.js';
      script.setAttribute('data-name', 'did-agent');
      script.setAttribute('data-mode', config.mode);
      script.setAttribute('data-client-key', config.clientKey);
      script.setAttribute('data-agent-id', config.agentId);
      script.setAttribute('data-monitor', config.monitor ? 'true' : 'false');
      script.setAttribute('data-light-mode', config.lightMode ? 'true' : 'false');
      script.setAttribute('data-orientation', config.orientation || 'horizontal');
      script.setAttribute('data-position', config.position || 'right');
      script.setAttribute('data-open-mode', config.openMode || 'expanded');

      if (config.mode === 'full') {
        script.setAttribute('data-target-id', targetId);
      }

      script.onload = () => {
        // Script loaded successfully.
        // Wait briefly for D-ID DOM components to initialize
        setTimeout(() => {
          setIsLoading(false);
          setAgentMounted(true);
        }, 1200);
      };

      script.onerror = () => {
        setIsLoading(false);
        setLoadError(
          'Failed to load the D-ID embed script from https://agent.d-id.com/v2/index.js. Please check your network connection, ad blocker, or firewall.'
        );
      };

      document.body.appendChild(script);
    } else {
      // Script is already in DOM
      setIsLoading(false);
      setAgentMounted(true);
    }

    return () => {
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [config.agentId, config.clientKey, config.mode, configured, targetId]);

  // Trigger click on the D-ID fabio button if the user clicks the "Interact" action
  const handleOpenFabioWidget = () => {
    const fabioBtn = (
      document.querySelector('.didagent__fabio__button') ||
      document.querySelector('[data-testid="didagent_root"]') ||
      document.querySelector('.didagent__widget')
    ) as HTMLElement | null;

    if (fabioBtn) {
      fabioBtn.click();
    } else {
      // If direct class query didn't match, scroll smoothly to bottom right
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  };

  // Localized UI strings
  const labels = {
    en: {
      badge: 'D-ID Interactive Talking Avatar',
      ready: 'D-ID Agent Live',
      loading: 'Connecting to D-ID WebRTC Stream...',
      fabioActive: 'Interactive Avatar Active',
      fabioDesc: 'Nova is ready to talk! The official D-ID interactive avatar widget is running in the bottom-right corner.',
      openWidgetBtn: 'Open Talking Avatar',
      unconfiguredTitle: 'D-ID Agent Integration Ready',
      unconfiguredDesc: 'Connect your official D-ID interactive talking avatar to Nova.',
      envHint: 'To activate, provide your credentials in frontend/.env.local or frontend/src/config/didConfig.ts:',
      originNote: 'Important: Make sure your D-ID Client Key includes http://localhost:5173 (and port 5000) under Allowed Domains in D-ID Creative Studio.',
      previewPlaceholder: 'Preview SVG Placeholder Avatar',
      hidePreview: 'Show Configuration Info',
      docsLink: 'D-ID Embed Quickstart Documentation',
      retry: 'Retry Connection',
      languageNote: 'Multilingual speech and agent persona are powered by your D-ID Studio agent configuration.',
    },
    hi: {
      badge: 'D-ID इंटरैक्टिव बात करने वाला अवतार',
      ready: 'D-ID एजेंट लाइव है',
      loading: 'D-ID WebRTC स्ट्रीम कनेक्ट हो रही है...',
      fabioActive: 'इंटरैक्टिव अवतार सक्रिय है',
      fabioDesc: 'नोवा बात करने के लिए तैयार है! आधिकारिक D-ID इंटरैक्टिव विजेट स्क्रीन के निचले-दाएं कोने में चल रहा है।',
      openWidgetBtn: 'बात करने वाला अवतार खोलें',
      unconfiguredTitle: 'D-ID एजेंट एकीकरण तैयार है',
      unconfiguredDesc: 'नोवा के साथ अपने आधिकारिक D-ID बात करने वाले अवतार को जोड़ें।',
      envHint: 'सक्रिय करने के लिए frontend/.env.local या frontend/src/config/didConfig.ts में अपनी क्रेडेंशियल्स दर्ज करें:',
      originNote: 'महत्वपूर्ण: सुनिश्चित करें कि D-ID स्टूडियो में Allowed Domains के तहत http://localhost:5173 शामिल है।',
      previewPlaceholder: 'SVG पूर्वावलोकन अवतार देखें',
      hidePreview: 'कॉन्फ़िगरेशन जानकारी देखें',
      docsLink: 'D-ID आधिकारिक दस्तावेज़',
      retry: 'पुनः प्रयास करें',
      languageNote: 'बहुभाषी आवाज़ और एजेंट व्यक्तित्व D-ID स्टूडियो कॉन्फ़िगरेशन द्वारा संचालित हैं।',
    },
    pa: {
      badge: 'D-ID ਇੰਟਰਐਕਟਿਵ ਗੱਲਬਾਤ ਅਵਤਾਰ',
      ready: 'D-ID ਏਜੰਟ ਲਾਈਵ ਹੈ',
      loading: 'D-ID WebRTC ਸਟ੍ਰੀਮ ਕਨੈਕਟ ਹੋ ਰਹੀ ਹੈ...',
      fabioActive: 'ਇੰਟਰਐਕਟਿਵ ਅਵਤਾਰ ਸਰਗਰਮ ਹੈ',
      fabioDesc: 'ਨੋਵਾ ਗੱਲ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ! ਅਧਿਕਾਰਤ D-ID ਇੰਟਰਐਕਟਿਵ ਵਿਜੇਟ ਸਕ੍ਰੀਨ ਦੇ ਹੇਠਲੇ-ਸੱਜੇ ਕੋਨੇ ਵਿੱਚ ਚੱਲ ਰਿਹਾ ਹੈ।',
      openWidgetBtn: 'ਗੱਲਬਾਤ ਅਵਤਾਰ ਖੋਲ੍ਹੋ',
      unconfiguredTitle: 'D-ID ਏਜੰਟ ਏਕੀਕਰਨ ਤਿਆਰ ਹੈ',
      unconfiguredDesc: 'ਨੋਵਾ ਦੇ ਨਾਲ ਆਪਣੇ ਅਧਿਕਾਰਤ D-ID ਗੱਲਬਾਤ ਕਰਨ ਵਾਲੇ ਅਵਤਾਰ ਨੂੰ ਜੋੜੋ।',
      envHint: 'ਸਰਗਰਮ ਕਰਨ ਲਈ frontend/.env.local ਜਾਂ frontend/src/config/didConfig.ts ਵਿੱਚ ਆਪਣੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਦਰਜ ਕਰੋ:',
      originNote: 'ਮਹੱਤਵਪੂਰਨ: ਯਕੀਨੀ ਬਣਾਓ ਕਿ D-ID ਸਟੂਡੀਓ ਵਿੱਚ Allowed Domains ਹੇਠ http://localhost:5173 ਸ਼ਾਮਲ ਹੈ।',
      previewPlaceholder: 'SVG ਅਵਤਾਰ ਝਲਕ ਵੇਖੋ',
      hidePreview: 'ਸੰਰਚਨਾ ਜਾਣਕਾਰੀ ਵੇਖੋ',
      docsLink: 'D-ID ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼',
      retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      languageNote: 'ਬਹੁਭਾਸ਼ਾਈ ਆਵਾਜ਼ ਅਤੇ ਏਜੰਟ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ D-ID ਸਟੂਡੀਓ ਸੰਰਚਨਾ ਦੁਆਰਾ ਸੰਚਾਲਿਤ ਹਨ।',
    },
  }[language] || {
    badge: 'D-ID Interactive Talking Avatar',
    ready: 'D-ID Agent Live',
    loading: 'Connecting to D-ID WebRTC Stream...',
    fabioActive: 'Interactive Avatar Active',
    fabioDesc: 'Nova is ready to talk! The official D-ID interactive avatar widget is running in the bottom-right corner.',
    openWidgetBtn: 'Open Talking Avatar',
    unconfiguredTitle: 'D-ID Agent Integration Ready',
    unconfiguredDesc: 'Connect your official D-ID interactive talking avatar to Nova.',
    envHint: 'To activate, provide your credentials in frontend/.env.local or frontend/src/config/didConfig.ts:',
    originNote: 'Important: Make sure your D-ID Client Key includes http://localhost:5173 under Allowed Domains in D-ID Studio.',
    previewPlaceholder: 'Preview SVG Placeholder Avatar',
    hidePreview: 'Show Configuration Info',
    docsLink: 'D-ID Embed Quickstart Documentation',
    retry: 'Retry Connection',
    languageNote: 'Multilingual speech and agent persona are powered by your D-ID Studio agent configuration.',
  };

  return (
    <div className={`relative flex flex-col bg-charcoal-900 text-white rounded-3xl border border-charcoal-800 shadow-xl overflow-hidden ${className}`}>
      {/* Top Status Bar */}
      <div className="px-4 py-3 bg-charcoal-950/80 border-b border-charcoal-800/80 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${configured && !loadError ? 'bg-emerald-400 animate-ping' : 'bg-lavender-500'}`}></span>
          <span className="font-semibold text-lavender-300">{labels.badge}</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-charcoal-800 text-charcoal-300 uppercase">
            {config.mode === 'fabio' ? 'D-ID Fabio Mode' : 'Embedded Stream'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {configured && !loadError && (
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{labels.ready}</span>
            </span>
          )}
          {showFallbackToggle && !configured && (
            <button
              onClick={() => setShowPlaceholderPreview(!showPlaceholderPreview)}
              className="text-[11px] text-lavender-300 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              {showPlaceholderPreview ? labels.hidePreview : labels.previewPlaceholder}
            </button>
          )}
        </div>
      </div>

      {/* Main Avatar Display Stage */}
      <div className="relative min-h-[380px] sm:min-h-[440px] flex-1 flex flex-col items-center justify-center p-6 text-center">
        {/* CASE 1: Configured and active */}
        {configured && (
          <div className="w-full h-full flex-1 flex flex-col items-center justify-center relative">
            {config.mode === 'full' ? (
              <div
                id={targetId}
                ref={containerRef}
                className="w-full h-full min-h-[380px] sm:min-h-[440px] rounded-2xl overflow-hidden relative flex items-center justify-center"
              />
            ) : (
              /* Fabio mode: The widget floats in bottom-right corner */
              <div className="space-y-4 max-w-md mx-auto my-auto animate-fadeIn">
                <div className="relative group mx-auto w-24 h-24 sm:w-28 sm:h-28">
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-lavender-500 to-indigo-600 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
                  <div className="relative w-full h-full rounded-full bg-charcoal-950 border-2 border-lavender-400 flex items-center justify-center shadow-2xl">
                    <Video className="w-10 h-10 sm:w-12 sm:h-12 text-lavender-300" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {labels.fabioActive}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed">
                    {labels.fabioDesc}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleOpenFabioWidget}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-lavender-600 to-indigo-600 hover:from-lavender-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-lavender-900/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{labels.openWidgetBtn}</span>
                  </button>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal-950/80 border border-charcoal-800 text-[11px] text-charcoal-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Agent ID: <code className="text-lavender-300">{config.agentId}</code></span>
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && !loadError && (
              <div className="absolute inset-0 bg-charcoal-900/90 backdrop-blur-xs flex flex-col items-center justify-center gap-3 p-6 z-10">
                <RefreshCw className="w-8 h-8 text-lavender-400 animate-spin" />
                <p className="text-xs text-lavender-200 font-medium text-center">
                  {labels.loading}
                </p>
                <span className="text-[10px] text-charcoal-400">
                  Agent ID: {config.agentId}
                </span>
              </div>
            )}
          </div>
        )}

        {/* CASE 2: Error state */}
        {loadError && (
          <div className="w-full max-w-md p-6 bg-amber-950/40 border border-amber-800/80 rounded-2xl text-left space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>D-ID Connection Alert</span>
            </div>
            <p className="text-xs text-amber-200 leading-relaxed break-words font-mono bg-charcoal-950/80 p-3 rounded-lg border border-amber-900/60">
              {loadError}
            </p>
            <div className="text-[11px] text-charcoal-300 space-y-1">
              <p>• Verify that your D-ID Client Key allows <code className="text-lavender-300">http://localhost:5173</code> in D-ID Studio.</p>
              <p>• Ensure your D-ID account has active streaming credits.</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-semibold hover:bg-amber-500/30 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{labels.retry}</span>
            </button>
          </div>
        )}

        {/* CASE 3: Not configured */}
        {!configured && (
          <div className="w-full max-w-lg text-center">
            {showPlaceholderPreview ? (
              <div className="space-y-4 py-4">
                <NovaAvatar size="xl" showControls={true} />
                <div className="text-xs text-charcoal-400">
                  <p className="font-semibold text-white">Placeholder Avatar Active</p>
                  <p className="text-[11px]">Ready to be replaced by your official D-ID interactive stream.</p>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-charcoal-950/90 border border-charcoal-800 rounded-2xl text-left space-y-4 shadow-lg">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-lavender-500/20 border border-lavender-500/40 flex items-center justify-center text-lavender-400 flex-shrink-0">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{labels.unconfiguredTitle}</h4>
                    <p className="text-xs text-charcoal-400">{labels.unconfiguredDesc}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="text-charcoal-300">{labels.envHint}</p>
                  <pre className="p-3 rounded-xl bg-black/60 border border-charcoal-800 font-mono text-[11px] text-lavender-300 overflow-x-auto">
{`# Create or edit frontend/.env.local:
VITE_DID_AGENT_ID=v2_agt_aDMI2Kiz
VITE_DID_CLIENT_KEY=ck_jEHI6Vqjh0Ubv2QkY9MhQ
VITE_DID_MODE=fabio`}
                  </pre>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-900/50 text-[11px] text-indigo-200/90 space-y-1">
                  <p className="font-semibold flex items-center gap-1.5 text-indigo-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Domain Security Whitelist</span>
                  </p>
                  <p className="leading-relaxed">
                    {labels.originNote}
                  </p>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px]">
                  <a
                    href="https://docs.d-id.com/docs/embed-quickstart"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-lavender-400 hover:text-lavender-300 underline underline-offset-2"
                  >
                    <span>{labels.docsLink}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => setShowPlaceholderPreview(true)}
                    className="px-3 py-1 rounded-lg bg-charcoal-800 text-charcoal-200 hover:text-white transition-colors cursor-pointer"
                  >
                    {labels.previewPlaceholder}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info Strip */}
      <div className="px-4 py-2.5 bg-charcoal-950 border-t border-charcoal-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-charcoal-400">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-lavender-400" />
          <span>{labels.languageNote}</span>
        </span>
        <span className="font-mono text-[10px] text-charcoal-500">
          Agent: {config.agentId} • Mode: {config.mode}
        </span>
      </div>
    </div>
  );
};
