import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductAdintMassCollection } from "@/components/ui/products/adint-mass-collection/prodcut-detail"
import { HeroAdintMassCollection } from "@/components/ui/products/adint-mass-collection/product-hero"

export const metadata: Metadata = {
  title: "ADINT Mass Collection",
  description:
    "Capturing massive data on a global scale remotely with six months of historical insights",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroAdintMassCollection />
        <ProductAdintMassCollection />
      </main>
      <Footer />
    </div>
  )
}
