"use client"

import manifest from "@/src/assets/image-manifest.json"

const images: Record<string, { hash: string; widths: number[] } | undefined> =
  manifest

/** Maps an imported asset to the variants made by scripts/optimize-images.mjs. */
export default function imageLoader({
  src,
  width,
}: {
  src: string
  width: number
}) {
  const name = src.slice(src.lastIndexOf("/") + 1).split(".")[0]
  const image = images[name]
  if (!image) return src

  const fit = image.widths.find((w) => w >= width) ?? image.widths.at(-1)
  return `/images/${name}.${image.hash}-${fit}.webp`
}
