import React, { useState } from 'react';
import { FallbackImageKind } from '../types';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackKind: FallbackImageKind;
  className?: string;
}

const LOCAL_PHOTO_FALLBACK: Partial<Record<FallbackImageKind, string>> = {
  laptop: './images/tanhongha/dell-latitude-7450.jpg',
  pc: './images/tanhongha/thh-office-pc.png',
  printer: './images/tanhongha/hp-mfp-e826dn.png',
};

function renderVectorFallback(kind: FallbackImageKind, label: string) {
  const palettes: Record<FallbackImageKind, { bg: string; accent: string; title: string }> = {
    laptop: { bg: '#FFF5F5', accent: '#B60000', title: 'LAPTOP CHÍNH HÃNG' },
    pc: { bg: '#FEF2F2', accent: '#820000', title: 'PC TÂN HỒNG HÀ' },
    monitor: { bg: '#F8FAFC', accent: '#0C2F6C', title: 'MÀN HÌNH LED/IPS' },
    gpu: { bg: '#FFF1F2', accent: '#B60000', title: 'CARD ĐỒ HỌA RTX' },
    component: { bg: '#F8FAFC', accent: '#B60000', title: 'LINH KIỆN CHÍNH HÃNG' },
    apple: { bg: '#F8FAFC', accent: '#334155', title: 'APPLE CHÍNH HÃNG' },
    gear: { bg: '#FFF5F5', accent: '#B60000', title: 'GAMING GEAR' },
    printer: { bg: '#FEF2F2', accent: '#B60000', title: 'THIẾT BỊ VĂN PHÒNG' },
    storage: { bg: '#F8FAFC', accent: '#820000', title: 'LƯU TRỮ DỮ LIỆU' },
    cooling: { bg: '#F8FAFC', accent: '#B60000', title: 'TẢN NHIỆT PC' },
    network: { bg: '#F8FAFC', accent: '#0C2F6C', title: 'THIẾT BỊ MẠNG' },
  };
  const pal = palettes[kind];

  return (
    <div
      className="product-fallback-art"
      style={{ background: pal.bg, borderColor: '#E2E8F0' }}
      aria-label={label}
    >
      <div className="pfa-badge" style={{ background: pal.accent }}>
        {pal.title}
      </div>
      <div className="pfa-icon">TÂN HỒNG HÀ GROUP</div>
    </div>
  );
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  fallbackKind,
  className = '',
}) => {
  const [stage, setStage] = useState<'primary' | 'local' | 'svg'>('primary');

  if (stage === 'svg') {
    return renderVectorFallback(fallbackKind, alt);
  }

  const currentSrc =
    stage === 'primary' ? src : LOCAL_PHOTO_FALLBACK[fallbackKind] || '';

  if (stage === 'local' && !currentSrc) {
    return renderVectorFallback(fallbackKind, alt);
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        if (stage === 'primary' && LOCAL_PHOTO_FALLBACK[fallbackKind]) {
          setStage('local');
        } else {
          setStage('svg');
        }
      }}
    />
  );
};
