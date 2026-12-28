import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { ProductAdintDataOptimization } from "@/components/ui/products/adint-data-optimization/prodcut-detail"
import { HeroAdintDataOptimization } from "@/components/ui/products/adint-data-optimization/product-hero"

export const metadata: Metadata = {
  title: "ADINT Data Optimization",
  description:
    "Once data is collected into the system, Biover's experts begin to study, analyze, and enhance the compiled data",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroAdintDataOptimization />
        <ProductAdintDataOptimization />
      </main>
      <Footer />
    </div>
  )
}
