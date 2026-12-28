import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductBiometricIdentification } from "@/components/ui/products/biometric-identification-kit/prodcut-detail"
import { HeroBiometricIdentification } from "@/components/ui/products/biometric-identification-kit/product-hero"

export const metadata: Metadata = {
  title: "Biometric Identification Kit",
  description:
    "An all-in-one, Windows-based biometric tablet device",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroBiometricIdentification />
        <ProductBiometricIdentification />
      </main>
      <Footer />
    </div>
  )
}
