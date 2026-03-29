import { useEffect, useRef, useState } from 'react';
import { Player, Effect, Module, Webcam, Dom } from '@banuba/webar';

const CLIENT_TOKEN = 'Qk5CIAzl+nba2u1g/e5qzpN9qO/TSUyDFmXqRBdF7oIxE4oQ9B1fP3u7ZSLcIfLWKN+96cP6D5TlyVepryDkcLmJ79GnzCz5/r046/sY8XNnHV6w+e8qsQLKtNMxHr1ER3WxUaj3iHTtsob56nV+ertIya0ThzY3b85Akm6DI4URKxwWoTsCaD5Ofui2oUDlrzwFHCLhkbUuYMGuvFb5UyY6TcY/wJJXux9tUD89oe+LSBZ4lWUUhqfd3ID6XkkMkMdSZ8VrVvFx8qV92qSwy/hmDfrAQD31j+6e88Dw2hWEAKzzeuDSPDJiJ2AtTboNL+n2mmHXyC02E2EQ9AT5YFMDPYRTJUmxem7Uh5qoYpMUNw10Zmv8f+wghnXmAHoiREnedrqkk6cYuOKt8IRvRvsT9zvemYKuRjpl8zBl6HM9ieGW0DfyP2CpXa6ABT3kCOstF85ahmWsJ2HMXPgFx7RyfTIWLipveJsvnE5beKRuyUHMbdxJlT5kL/6Toh9j+ikUpcGEl1vbvs3wK24huAxdpwDikt/qFcHt0aX+gC0zFktwe4c0WT9ipfux3GCVY/c/Ye6grtxyX0HG8jxO7nIp/8cerE6/j45dacC69/WL2MkVe5s7pn4PfNEGLNA3wGpL4uqCvg4b9HNZbWWM8Og=';

const HAIR_COLORS = [
  { label: 'Blue',   file: 'effects/VTO_Hair_blue.zip',   bg: '#1a3bcc' },
  { label: 'Green',  file: 'effects/VTO_Hair_green.zip',  bg: '#1a8c2e' },
  { label: 'Red',    file: 'effects/VTO_Hair_red.zip',    bg: '#cc1a1a' },
  { label: 'Pink',   file: 'effects/VTO_Hair_pink.zip',   bg: '#d63384' },
  { label: 'Blonde', file: 'effects/VTO_Hair_blonde.zip', bg: '#d4a017' },
  { label: 'Black',  file: 'effects/VTO_Hair_black.zip',  bg: '#111'    },
  { label: 'None',   file: null,                           bg: '#555'    },
];

export default function App() {
  const containerRef = useRef(null);
  const playerRef    = useRef(null);
  const [status,       setStatus]       = useState('Initializing...');
  const [activeEffect, setActiveEffect] = useState(null);

  useEffect(() => {
    let player;

    async function init() {
      try {
        setStatus('Loading Banuba SDK...');
        player = await Player.create({
          clientToken: CLIENT_TOKEN,
          locateFile: {
            'BanubaSDK.wasm':      '/BanubaSDK.wasm',
            'BanubaSDK.simd.wasm': '/BanubaSDK.simd.wasm',
            'BanubaSDK.data':      '/BanubaSDK.data',
          },
        });

        playerRef.current = player;

        setStatus('Loading hair module...');
        const hairModule = await Module.preload('/modules/hair.zip');
        await player.addModule(hairModule);

        player.use(new Webcam());
        Dom.render(player, containerRef.current);

        setStatus('Ready');
      } catch (err) {
        console.error(err);
        setStatus(`Error: ${err.message}`);
      }
    }

    init();

    return () => {
      player?.stop();
      if (containerRef.current) {
        Dom.unmount(containerRef.current);
      }
    };
  }, []);

  const applyEffect = async (item) => {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (item.file) {
        await player.applyEffect(new Effect(item.file));
      } else {
        await player.clearEffect();
      }
      setActiveEffect(item.label);
    } catch (err) {
      console.error('Failed to apply effect:', err);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative' }}>

      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {status !== 'Ready' && (
        <div style={{
          position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.70)', color: '#fff', padding: '8px 20px',
          borderRadius: 8, fontSize: 14, whiteSpace: 'nowrap', zIndex: 10,
        }}>
          {status}
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)',
        paddingBottom: 24, zIndex: 10,
      }}>
        <div style={{
          display: 'flex', gap: 12, justifyContent: 'center',
          flexWrap: 'wrap', padding: '16px 16px 0',
        }}>
          {HAIR_COLORS.map((item) => (
            <button
              key={item.label}
              onClick={() => applyEffect(item)}
              title={item.label}
              style={{
                width: 52, height: 52, borderRadius: '50%',
                border: activeEffect === item.label
                  ? '3px solid #fff'
                  : '3px solid rgba(255,255,255,0.25)',
                background: item.bg,
                cursor: 'pointer',
                boxShadow: '0 2px 10px rgba(0,0,0,0.6)',
                fontSize: 11, color: '#fff', fontWeight: 600,
              }}
            >
              {!item.file ? 'Off' : ''}
            </button>
          ))}
        </div>

        {activeEffect && (
          <div style={{
            textAlign: 'center', color: 'rgba(255,255,255,0.7)',
            fontSize: 12, marginTop: 8,
          }}>
            Active: {activeEffect}
          </div>
        )}
      </div>
    </div>
  );
}
