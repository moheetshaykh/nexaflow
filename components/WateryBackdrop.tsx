"use client";

export function WateryBackdrop() {
  return (
    <>
      {/* Hidden SVG Fractal Noise Displacement Filter for genuine liquid distortion */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 opacity-0"
      >
        <defs>
          <filter
            id="watery-displacement"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.017"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="24s"
                values="0.011 0.017;0.015 0.012;0.009 0.019;0.011 0.017"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="24"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                dur="18s"
                values="20;30;18;20"
                repeatCount="indefinite"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>

      {/* Fixed Liquid Mesh + Water Caustic Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Distorted Liquid Mesh Blobs */}
        <div
          className="absolute inset-0"
          style={{ filter: "url(#watery-displacement)" }}
        >
          <div className="liquid-blob-1 absolute -left-32 -top-24 h-[32rem] w-[32rem] rounded-full bg-cyan-500/20 blur-[125px]" />
          <div className="liquid-blob-2 absolute right-[-8rem] top-[18%] h-[36rem] w-[36rem] rounded-full bg-indigo-500/18 blur-[135px]" />
          <div className="liquid-blob-3 absolute bottom-[-10rem] left-[20%] h-[30rem] w-[38rem] rounded-full bg-emerald-500/16 blur-[130px]" />
        </div>

        {/* Subtle Water Caustic / Ripple Shimmer Layers */}
        <div className="water-caustic-layer absolute inset-0 opacity-[0.07] mix-blend-screen" />
        <div className="water-ripple-layer absolute inset-0 opacity-[0.045] mix-blend-soft-light" />
      </div>
    </>
  );
}
