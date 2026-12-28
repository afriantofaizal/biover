import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductBioverAbis } from "@/components/ui/products/biover-abis/prodcut-detail"
import { HeroBioverAbis } from "@/components/ui/products/biover-abis/product-hero"

export const metadata: Metadata = {
  title: "Biover ABIS",
  description:
    "Multimodal biometric system for large-scale fingerprint matching, iris and face recognition",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroBioverAbis />
        <ProductBioverAbis />
      </main>
      <Footer />
    </div>
  )
}
