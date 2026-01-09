'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ROUTES } from '@/lib/constants';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({ className, width = 120, height = 40 }: LogoProps) {
  return (
    <Link href={ROUTES.HOME} className={className}>
      <Image
        src="/logo.png"
        alt="Linkbrary"
        width={width}
        height={height}
        style={{ width: 'auto', height: 'auto' }}
        priority
      />
    </Link>
  );
}

