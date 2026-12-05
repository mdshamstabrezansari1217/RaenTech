import Image, { type ImageProps } from 'next/image';
import type { CSSProperties } from 'react';
import styles from './branded-preview.module.css';

// Positions are percentages of the source artwork, before it is fitted to its card.
type ArtworkBrand = readonly [number, number, number, number, number, number, string];
const artwork = new Map<string, ArtworkBrand>([
  ['/images/case-studies/ai-branded-v3.png', [1586, 992, 4.2, 8.3, 11.3, 8, '#f9f6ff']],
  ['/images/case-studies/cloud-branded-v4.png', [1585, 992, 5.5, 8.8, 10.4, 7, '#edf3fc']],
  ['/images/case-studies/commerce-branded-v3.png', [1586, 992, 5.8, 8.3, 11, 7, '#f7f6f0']],
  ['/images/case-studies/payments-branded-v4.png', [1585, 992, 5.4, 9.5, 11.1, 7.5, '#f1f8f2']],
  ['/images/raentech-platform-preview.png', [2172, 724, 5.9, 10.6, 11.5, 8, '#f0f1f3']],
]);

type Props = Pick<ImageProps, 'alt' | 'sizes' | 'preload' | 'loading' | 'className'> & {
  src: string;
  fit?: 'contain' | 'cover';
};

export function BrandedPreview({ fit = 'contain', src, alt, ...props }: Props) {
  const brand = artwork.get(src);
  if (!brand) return <Image {...props} src={src} alt={alt} fill />;

  const [width, height, left, top, logoWidth, logoHeight, backgroundColor] = brand;
  const ratio = width / height;
  const frame = {
    '--art-width': `${fit === 'cover' ? 'max' : 'min'}(100cqw, ${ratio * 100}cqh)`,
    aspectRatio: ratio,
  } as CSSProperties;

  return (
    <span className={styles.container}>
      <span className={styles.artwork} style={frame}>
        <Image {...props} src={src} alt={alt} fill />
        <span
          aria-hidden="true"
          className={styles.wordmark}
          style={{ left: `${left}%`, top: `${top}%`, width: `${logoWidth}%`, height: `${logoHeight}%`, backgroundColor }}
        />
      </span>
    </span>
  );
}
