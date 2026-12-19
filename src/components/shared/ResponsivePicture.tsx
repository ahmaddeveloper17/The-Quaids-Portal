import { cn } from "@/lib/utils";

type ResponsivePictureProps = {
  base: string;
  widths: readonly number[];
  fallbackWidth: number;
  sizes: string;
  alt: string;
  width: number;
  height: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
};

export function ResponsivePicture({
  base,
  widths,
  fallbackWidth,
  sizes,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  className,
}: ResponsivePictureProps) {
  const avifSrcSet = widths.map((width) => `${base}-${width}.avif ${width}w`).join(", ");
  const webpSrcSet = widths.map((width) => `${base}-${width}.webp ${width}w`).join(", ");

  return (
    <>
      {priority ? (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={avifSrcSet}
          imageSizes={sizes}
          fetchPriority="high"
        />
      ) : null}
      <picture className={fill ? "contents" : undefined}>
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={`${base}-${fallbackWidth}.webp`}
          srcSet={webpSrcSet}
          sizes={sizes}
          alt={alt}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding={priority ? undefined : "async"}
          className={cn(fill && "absolute inset-0 h-full w-full", className)}
        />
      </picture>
    </>
  );
}
