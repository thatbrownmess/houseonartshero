export function GlassPrism({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      {/* Base glass shape */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ffffff15] to-[#ffffff02] backdrop-blur-md mix-blend-screen overflow-hidden" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
      
      {/* Chromatic aberration edges */}
      <div className="absolute inset-0 border-[2px] border-solid border-red-500/20 blur-[3px] transform -translate-x-[4px] mix-blend-screen" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
      <div className="absolute inset-0 border-[2px] border-solid border-blue-500/20 blur-[3px] transform translate-x-[4px] mix-blend-screen" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
      <div className="absolute inset-0 border-[2px] border-solid border-green-500/20 blur-[3px] transform translate-y-[4px] mix-blend-screen" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
      
      {/* Inner reflection */}
      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-white/5 rounded-full blur-[20px]" />
      
      {/* Dark vignette mask over the whole thing */}
      <div className="absolute inset-0 bg-radial-vignette mix-blend-multiply opacity-50" />
    </div>
  );
}
