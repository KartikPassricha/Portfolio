import { useId } from 'react';

export function ProjectVisual({ type }) {
  const uid = useId().replace(/:/g, '');
  const blueId = `ag-blue-${uid}`;
  const violetId = `ag-violet-${uid}`;

  if (type === 'airguard') {
    return (
      <div className="proj-schematic" aria-hidden="true">
        <svg viewBox="0 0 520 310" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={blueId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={violetId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* subtle bg rings */}
          <circle cx="260" cy="155" r="132" stroke="rgba(148,163,184,0.1)" strokeDasharray="4 6" />
          <circle cx="260" cy="155" r="88" stroke="rgba(56,189,248,0.14)" />

          {/* connecting flows */}
          <path d="M138 66 L202 126" stroke="#38BDF8" strokeOpacity="0.48" strokeWidth="1.5" />
          <path d="M138 155 L194 155" stroke="#38BDF8" strokeOpacity="0.48" strokeWidth="1.5" />
          <path d="M138 244 L202 184" stroke="#8B5CF6" strokeOpacity="0.48" strokeWidth="1.5" />
          <path d="M326 142 L384 96" stroke="#38BDF8" strokeOpacity="0.52" strokeWidth="1.5" />
          <path d="M326 168 L384 214" stroke="#8B5CF6" strokeOpacity="0.52" strokeWidth="1.5" />

          {/* left source nodes */}
          <rect x="20" y="42" width="118" height="48" rx="10" fill={`url(#${blueId})`} stroke="rgba(56,189,248,0.45)" />
          <text x="79" y="62" textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">CPCB Stations</text>
          <text x="79" y="78" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif">Delhi NCR live AQI</text>

          <rect x="20" y="131" width="118" height="48" rx="10" fill={`url(#${blueId})`} stroke="rgba(56,189,248,0.45)" />
          <text x="79" y="151" textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">7-Day ML Forecast</text>
          <text x="79" y="167" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif">7 pollutants · peaks</text>

          <rect x="20" y="220" width="118" height="48" rx="10" fill={`url(#${violetId})`} stroke="rgba(139,92,246,0.45)" />
          <text x="79" y="240" textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">Hybrid RAG</text>
          <text x="79" y="256" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif">MiniLM + BM25 + CE</text>

          {/* central orchestrator */}
          <rect x="194" y="106" width="132" height="98" rx="16" fill="#0E1525" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="260" cy="133" r="10" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" />
          <circle cx="260" cy="133" r="3.5" fill="#38BDF8" />
          <text x="260" y="160" textAnchor="middle" fill="#F5F7FA" fontSize="12" fontFamily="Space Grotesk, sans-serif" fontWeight="700">Agentic Core</text>
          <text x="260" y="177" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">AQI · Weather · KB</text>
          <text x="260" y="191" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="Inter, sans-serif">Specialized routing</text>

          {/* right outputs */}
          <rect x="384" y="64" width="116" height="62" rx="11" fill={`url(#${blueId})`} stroke="rgba(56,189,248,0.42)" />
          <text x="442" y="88" textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">Health Advisory</text>
          <text x="442" y="104" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif">Personalized guidance</text>
          <text x="442" y="117" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">React Dashboard</text>

          <rect x="384" y="184" width="116" height="62" rx="11" fill={`url(#${violetId})`} stroke="rgba(139,92,246,0.42)" />
          <text x="442" y="208" textAnchor="middle" fill="#F5F7FA" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">FastAPI + PG</text>
          <text x="442" y="224" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif">SQLAlchemy ORM</text>
          <text x="442" y="237" textAnchor="middle" fill="#C4B5FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Forecast APIs</text>

          {/* status footer label */}
          <text x="260" y="294" textAnchor="middle" fill="#8B95A7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            AIRGUARD ARCHITECTURE · DELHI NCR INTELLIGENCE PIPELINE
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'nexusbot') {
    return (
      <div className="proj-schematic" aria-hidden="true">
        <svg viewBox="0 0 420 205" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M126 102 L176 48" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.4" />
          <path d="M126 102 L176 102" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.4" />
          <path d="M126 102 L176 156" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.4" />
          <path d="M312 102 L346 102" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />

          <rect x="18" y="66" width="108" height="72" rx="12" fill="#0E1525" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="72" y="95" textAnchor="middle" fill="#F5F7FA" fontSize="11.5" fontFamily="Space Grotesk, sans-serif" fontWeight="700">NexusBot</text>
          <text x="72" y="112" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">AsyncIO</text>
          <text x="72" y="125" textAnchor="middle" fill="#9CA3AF" fontSize="8.8" fontFamily="Inter, sans-serif">Discord Gateway</text>

          <rect x="176" y="24" width="136" height="44" rx="9" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.42)" />
          <text x="244" y="43" textAnchor="middle" fill="#F5F7FA" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="600">Media &amp; Playlists</text>
          <text x="244" y="58" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="Inter, sans-serif">yt-dlp + FFmpeg stream</text>

          <rect x="176" y="80" width="136" height="44" rx="9" fill="rgba(139,92,246,0.14)" stroke="rgba(139,92,246,0.44)" />
          <text x="244" y="99" textAnchor="middle" fill="#F5F7FA" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="600">Markov Prompt Gen</text>
          <text x="244" y="114" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="Inter, sans-serif">Markovify Truth-or-Dare</text>

          <rect x="176" y="136" width="136" height="44" rx="9" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.42)" />
          <text x="244" y="155" textAnchor="middle" fill="#F5F7FA" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="600">Moderation Suite</text>
          <text x="244" y="170" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="Inter, sans-serif">Auto-mod &amp; warnings</text>

          <rect x="346" y="72" width="58" height="60" rx="9" fill="rgba(245,247,250,0.05)" stroke="rgba(245,247,250,0.22)" />
          <text x="375" y="99" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">JSON</text>
          <text x="375" y="114" textAnchor="middle" fill="#9CA3AF" fontSize="8.5" fontFamily="Inter, sans-serif">State</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="proj-schematic" aria-hidden="true">
      <svg viewBox="0 0 420 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M98 102 L126 102" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.5" />
        <path d="M242 102 L270 102" stroke="#8B5CF6" strokeOpacity="0.6" strokeWidth="1.5" />
        <path d="M332 76 L354 56" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M332 128 L354 148" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" />

        <rect x="16" y="70" width="82" height="64" rx="10" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.38)" />
        <text x="57" y="98" textAnchor="middle" fill="#F5F7FA" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="600">Text</text>
        <text x="57" y="113" textAnchor="middle" fill="#9CA3AF" fontSize="8.6" fontFamily="Inter, sans-serif">Tokenized</text>

        <rect x="126" y="56" width="116" height="92" rx="13" fill="#0E1525" stroke="#8B5CF6" strokeWidth="1.5" />
        <text x="184" y="88" textAnchor="middle" fill="#F5F7FA" fontSize="12" fontFamily="Space Grotesk, sans-serif" fontWeight="700">DistilBERT</text>
        <text x="184" y="106" textAnchor="middle" fill="#C4B5FD" fontSize="9.2" fontFamily="JetBrains Mono, monospace">PyTorch · HF</text>
        <rect x="148" y="118" width="72" height="19" rx="5" fill="rgba(52,211,153,0.14)" stroke="rgba(52,211,153,0.4)" />
        <text x="184" y="131" textAnchor="middle" fill="#34D399" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="600">81%+ ACC</text>

        {/* mini multi-class probability bars */}
        <rect x="270" y="62" width="134" height="80" rx="10" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.32)" />
        <text x="284" y="81" fill="#F5F7FA" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="600">Multi-Class Eval</text>
        <rect x="284" y="92" width="90" height="6" rx="3" fill="rgba(245,247,250,0.08)" />
        <rect x="284" y="92" width="74" height="6" rx="3" fill="#38BDF8" />
        <rect x="284" y="106" width="90" height="6" rx="3" fill="rgba(245,247,250,0.08)" />
        <rect x="284" y="106" width="56" height="6" rx="3" fill="#8B5CF6" />
        <rect x="284" y="120" width="90" height="6" rx="3" fill="rgba(245,247,250,0.08)" />
        <rect x="284" y="120" width="64" height="6" rx="3" fill="#34D399" />

        <text x="210" y="182" textAnchor="middle" fill="#8B95A7" fontSize="9" fontFamily="JetBrains Mono, monospace">
          FASTAPI INFERENCE · POSTGRESQL PERSISTENCE
        </text>
      </svg>
    </div>
  );
}
