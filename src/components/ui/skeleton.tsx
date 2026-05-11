import type { CSSProperties } from 'react';

type SkeletonProps = {
  w?: number | string;
  h?: number | string;
  r?: number | string;
  style?: CSSProperties;
};

export function Skeleton({ w = '100%', h = 16, r = 6, style }: SkeletonProps) {
  return (
    <div
      className="sd-skel"
      style={{ width: w, height: h, borderRadius: r, ...style }}
    />
  );
}
