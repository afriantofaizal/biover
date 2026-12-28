import Image from 'next/image'
import assets from '@/src/assets/assets'
import { cn } from '@/src/lib/utils'

/**
 * Both themes are in the HTML so the right one shows on first paint. The hidden
 * one is never downloaded: browsers skip lazy images that aren't displayed.
 */
const Logo = ({ className, sizes = '124px' }: { className?: string; sizes?: string }) => (
  <>
    <Image
      src={assets.logo_light}
      alt="Biover"
      sizes={sizes}
      className={cn('h-auto max-h-8 w-auto dark:hidden', className)}
    />
    <Image
      src={assets.logo_dark}
      alt="Biover"
      sizes={sizes}
      className={cn('hidden h-auto max-h-8 w-auto dark:block', className)}
    />
  </>
)

export { Logo }
