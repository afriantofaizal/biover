import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductSuperBioverMatcher88 } from "@/components/ui/products/super-biover-matcher-88/prodcut-detail"
import { HeroSuperBioverMatcher88 } from "@/components/ui/products/super-biover-matcher-88/product-hero"

export const metadata: Metadata = {
  title: "Super Biover Matcher 8.8",
  description:
    "Next-Generation Neural Biometric Matching",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSuperBioverMatcher88 />
        <ProductSuperBioverMatcher88 />
      </main>
      <Footer />
    </div>
  )
}
