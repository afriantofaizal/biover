import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductSuperBioverMatcher42 } from "@/components/ui/products/super-biover-matcher-42/prodcut-detail"
import { HeroSuperBioverMatcher42 } from "@/components/ui/products/super-biover-matcher-42/product-hero"

export const metadata: Metadata = {
  title: "Super Biover Matcher 4.2",
  description:
    "Proven Enterprise Matching Foundation",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSuperBioverMatcher42 />
        <ProductSuperBioverMatcher42 />
      </main>
      <Footer />
    </div>
  )
}
