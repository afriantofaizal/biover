// Pre-generates responsive WebP variants, because a static export has no image
// server. Runs before `dev` and `build`; unchanged images are skipped.
import { createHash } from "node:crypto"
import { existsSync, globSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs"
import { availableParallelism } from "node:os"
import { basename } from "node:path"
import sharp from "sharp"

// Keep in step with deviceSizes and imageSizes in next.config.ts.
const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920]
const QUALITY = 78
const OUT = "public/images"

mkdirSync(OUT, { recursive: true })
const manifest = {}
const keep = new Set()
const jobs = []

for (const file of globSync("src/assets/**/*.webp").sort()) {
  const name = basename(file, ".webp")
  if (manifest[name]) throw new Error(`Image names must be unique: ${file}`)

  const source = readFileSync(file)
  const hash = createHash("sha256").update(source).update(`q${QUALITY}`).digest("hex").slice(0, 8)
  const { width } = await sharp(source).metadata()
  // Never upscale: the largest variant is the original width, up to 1920.
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))]

  manifest[name] = { hash, widths }
  for (const w of widths) {
    const out = `${name}.${hash}-${w}.webp`
    keep.add(out)
    if (existsSync(`${OUT}/${out}`)) continue
    jobs.push(async () => {
      const resized = await sharp(source).resize(w).webp({ quality: QUALITY }).toBuffer()
      // Re-encoding at full size can come out larger than the original.
      writeFileSync(`${OUT}/${out}`, w === width && source.length < resized.length ? source : resized)
    })
  }
}

await Promise.all(
  Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
    while (jobs.length) await jobs.pop()()
  })
)

for (const file of readdirSync(OUT)) {
  if (/\.[0-9a-f]{8}-\d+\.webp$/.test(file) && !keep.has(file)) unlinkSync(`${OUT}/${file}`)
}

writeFileSync("src/assets/image-manifest.json", JSON.stringify(manifest, null, 2) + "\n")
console.log(`Images ready: ${keep.size} variants of ${Object.keys(manifest).length} files`)
