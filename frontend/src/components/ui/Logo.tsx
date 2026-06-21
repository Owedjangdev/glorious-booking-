import { useState } from 'react';
import { cn } from '../../lib/cn';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

interface LogoProps {
  /** Taille du wordmark. */
  size?: LogoSize;
  /**
   * Couleur du sous-titre « TOUCH » (repli texte uniquement).
   * - `light` : sur fond sombre (header, footer)
   * - `dark` : sur fond clair
   */
  tone?: 'light' | 'dark';
  /** Affiche le sous-titre « TOUCH » (repli texte uniquement). */
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Source du logo officiel « Glorious Touch ».
 * Déposez le fichier ici : frontend/public/brand/glorious-logo.png
 * (idéalement un PNG/SVG à fond transparent pour le header noir).
 * Tant que le fichier est absent, le repli calligraphié s'affiche.
 */
const LOGO_SRC = '/brand/glorious-logo.png';

const hauteurImg: Record<LogoSize, string> = {
  sm: 'h-12',
  md: 'h-16',
  lg: 'h-24',
  xl: 'h-32 sm:h-44',
};

const tailleScript: Record<LogoSize, string> = {
  sm: 'text-3xl',
  md: 'text-4xl',
  lg: 'text-6xl',
  xl: 'text-7xl sm:text-8xl',
};

const tailleSub: Record<LogoSize, string> = {
  sm: 'text-[9px] tracking-[0.3em]',
  md: 'text-[11px] tracking-[0.35em]',
  lg: 'text-sm tracking-[0.45em]',
  xl: 'text-base tracking-[0.5em]',
};

/**
 * Marque « Glorious Touch ».
 * Affiche le logo officiel s'il est disponible, sinon un repli typographique :
 * « Glorious » en calligraphie or métallique + « TOUCH » en capitales espacées.
 */
export function Logo({
  size = 'sm',
  tone = 'light',
  showSubtitle = true,
  className,
}: LogoProps) {
  const [imgOk, setImgOk] = useState(true);

  if (imgOk) {
    return (
      <img
        src={LOGO_SRC}
        alt="Glorious Touch"
        className={cn('w-auto object-contain', hauteurImg[size], className)}
        onError={() => setImgOk(false)}
      />
    );
  }

  // Repli typographique (tant que le logo image n'est pas fourni).
  return (
    <span className={cn('inline-flex flex-col items-center leading-none', className)}>
      <span
        className={cn(
          'font-script bg-gradient-to-b from-or-light via-or to-[#8a6608] bg-clip-text text-transparent',
          tailleScript[size],
        )}
      >
        Glorious
      </span>
      {showSubtitle && (
        <span
          className={cn(
            'mt-0.5 font-serif font-semibold uppercase',
            tailleSub[size],
            tone === 'light' ? 'text-white/85' : 'text-noir/80',
          )}
        >
          Touch
        </span>
      )}
    </span>
  );
}
