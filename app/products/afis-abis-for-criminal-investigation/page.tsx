import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductAfisAbis } from "@/components/ui/products/afis-abis-for-criminal-investigation/prodcut-detail"
import { HeroAfisAbis } from "@/components/ui/products/afis-abis-for-criminal-investigation/product-hero"

export const metadata: Metadata = {
  title: "AFIS/ABIS for Criminal Investigation",
  description:
    "Forensic-Grade Identity Intelligence Platform",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroAfisAbis />
        <ProductAfisAbis />
      </main>
      <Footer />
    </div>
  )
}
