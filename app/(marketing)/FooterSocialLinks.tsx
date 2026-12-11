const SHOW_SOCIAL_MEDIA = false;

export default function FooterSocialLinks() {
  if (!SHOW_SOCIAL_MEDIA) return null;

  return (
    <div className="flex items-center gap-2.5">
      {/* Facebook */}
      <a
        href="#facebook"
        aria-label="Facebook"
        className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors"
      >
        f
      </a>
      {/* Instagram */}
      <a
        href="#instagram"
        aria-label="Instagram"
        className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      {/* X */}
      <a
        href="#x"
        aria-label="X"
        className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-semibold transition-colors"
      >
        𝕏
      </a>
      {/* LinkedIn */}
      <a
        href="#linkedin"
        aria-label="LinkedIn"
        className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors"
      >
        in
      </a>
    </div>
  );
}
