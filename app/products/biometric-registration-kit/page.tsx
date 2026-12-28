import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductBiometricRegistration } from "@/components/ui/products/biometric-registration-kit/prodcut-detail"
import { HeroBiometricRegistration } from "@/components/ui/products/biometric-registration-kit/product-hero"

export const metadata: Metadata = {
  title: "Biometric Registration Kit",
  description:
    "A mobile registration office, packed in one rugged case",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroBiometricRegistration />
        <ProductBiometricRegistration />
      </main>
      <Footer />
    </div>
  )
}
