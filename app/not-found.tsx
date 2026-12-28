import type { Metadata } from "next"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Footer } from "@/components/ui/global/footer"
import { cn } from "@/src/lib/utils"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <div>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-start justify-center px-6 outline-none md:px-8 lg:px-12"
      >
        <h1 className="text-4xl leading-tight font-semibold lg:text-6xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-2xl text-base font-medium text-muted-foreground md:text-lg">
          The page may have moved, or the address may be wrong.
        </p>
        <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <Link href="/" className={cn(buttonVariants(), "h-12 px-8")}>
            Go to homepage
          </Link>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "outline" }), "h-12 px-8")}
          >
            Contact us
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
