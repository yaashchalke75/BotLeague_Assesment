import { useState, type ImgHTMLAttributes } from "react";

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallback: React.ReactNode;
  wrapperClassName?: string;
}

/**
 * Renders an <img> and swaps to a provided fallback node if the source
 * fails to load (e.g. the asset hasn't been dropped into /public yet).
 */
export default function ImageWithFallback({
  src,
  fallback,
  wrapperClassName = "",
  className = "",
  alt = "",
  ...rest
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className={wrapperClassName}>{fallback}</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
