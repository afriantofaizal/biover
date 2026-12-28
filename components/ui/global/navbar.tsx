'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import assets from '@/src/assets/assets'
import { buttonVariants } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { IconMenu2 } from '@tabler/icons-react';
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/ui/global/logo'
import { cn } from '@/src/lib/utils'

// Most visits never open this, so its code loads on first use.
const loadMobileMenu = () => import('@/components/ui/global/mobile-menu')
const MobileMenu = dynamic(
  () => loadMobileMenu().then((mod) => mod.MobileMenu),
  { ssr: false }
)

// Pages whose background stays dark in every theme.
const DARK_PAGES = ['/license-verification']


export interface MenuItem {
  title: string
  url: string
  description?: string
  icon?: React.ReactNode
  items?: MenuItem[]
}
export interface NavButton {
  text: string
  url: string
  icon?: React.ReactNode
}
interface GettingStarted {
  image: StaticImageData
  imageAlt: string
  title: string
  description: string
  button: NavButton
}
interface Buttons {
  primary?: NavButton
  secondary?: NavButton
}
interface NavbarProps {
  className?: string
  menu?: MenuItem[]
  buttons?: Buttons
  gettingStarted?: GettingStarted
}

const Navbar = ({
  menu = [
    {
      title: 'Home',
      url: '/',
    },
    {
      title: 'Products',
      url: '#',
      items: [
        {
          title: "Biometric Registration Kit",
          description: "A mobile registration office, packed in one rugged case",
          url: "/products/biometric-registration-kit",
        },
        {
          title: "Biometric Identification Kit",
          description: "An all-in-one, Windows-based biometric tablet device",
          url: "/products/biometric-identification-kit",
        },
        {
          title: "Biover ABIS",
          description: "Multimodal biometric system for large-scale fingerprint matching, iris and face recognition",
          url: "/products/biover-abis",
        },
        {
          title: "AFIS/ABIS for Criminal Investigation",
          description: "Forensic-Grade Identity Intelligence Platform",
          url: "/products/afis-abis-for-criminal-investigation",
        },
        {
          title: "Super Biover Matcher 8.8",
          description: "Next-Generation Neural Biometric Matching",
          url: "/products/super-biover-matcher-88",
        },
        {
          title: "Super Biover Matcher 4.2",
          description: "Proven Enterprise Matching Foundation",
          url: "/products/super-biover-matcher-42",
        },
        {
          title: "ADINT Mass Collection",
          description: "Capturing massive data on a global scale remotely with six months of historical insights",
          url: "/products/adint-mass-collection",
        },
        {
          title: "ADINT Data Optimization",
          description: "Once data is collected into the system, Biover's experts begin to study, analyze, and enhance the compiled data",
          url: "/products/adint-data-optimization",
        },
      ],
    },
    {
      title: 'Solutions',
      url: '/solutions',
    },
    {
      title: 'About Us',
      url: '/about-us',
    },
    {
      title: 'Contact',
      url: '/contact',
    },
  ],

  gettingStarted = {
    image: assets.biometric,
    imageAlt: 'Getting Started',
    title: 'Getting Started',
    description:
      "Challenge or limitation facing your identity infrastructure? We'd love to explore how Biover can help you achieve breakthrough identity certainty at scale.",
    button: {
      text: 'Contact Sales',
      url: '/contact',
    },
  },

  buttons= {
    secondary: {
      text: 'Product verification',
      url: '/license-verification',
    },
  },

  className,

}: NavbarProps) => {


  const pathname = usePathname().replace(/\/$/, '')
  const [menuRequested, setMenuRequested] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

      return (
        <header
            className={cn(
            'fixed top-0 inset-x-0 z-50',
            'mx-4 w-auto max-w-5xl',
            'my-4 md:mx-auto',
            'border border-border',
            'bg-background/80 p-3',
            'backdrop-blur-xl rounded-xl',
            DARK_PAGES.includes(pathname) && 'dark scheme-dark text-foreground',
            className
        )}
        >

            {/* ===========================================
            * Desktop
            * =========================================== */}
            <div className="hidden lg:block">
                <nav className="flex items-center justify-between">
                    {/* Logo */}

                    <Link
                        href="/"
                        className="flex items-center gap-2"
                    >

                        <Logo />

                    </Link>

                    {/* Navigation */}
                    <div className="flex items-center">
                        <NavigationMenu>
                            <NavigationMenuList>
                                {menu.map((item) => (
                                <div key={item.title} >

                                    {renderMenuItem(item, gettingStarted)}

                                </div>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Verification Button */}
                    {buttons?.secondary && (
                    <Link
                        href={buttons.secondary.url}
                            className={cn(
                                buttonVariants({ size: 'lg' }),
                            )}
                    >
                        {buttons.secondary.text}
                    </Link>
                    )}
                </nav>
            </div>

            {/* ===========================================
            * Mobile
            * =========================================== */}

            <div className="block lg:hidden">


                <div className="flex items-center justify-between">


                {/* Logo */}

                <Link
                    href="/"
                    className="flex items-center gap-2"
                >

                    <Logo />

                </Link>


                {/* Mobile Menu */}

                <button
                  type="button"
                  aria-label="Open menu"
                  aria-haspopup="dialog"
                  aria-expanded={menuOpen}
                  onPointerEnter={loadMobileMenu}
                  onFocus={loadMobileMenu}
                  onClick={() => {
                    setMenuRequested(true)
                    setMenuOpen(true)
                  }}
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'icon' })
                  )}
                >
                  <IconMenu2 stroke={2} />
                </button>

                {menuRequested && (
                  <MobileMenu
                    open={menuOpen}
                    onOpenChange={setMenuOpen}
                    menu={menu}
                    action={buttons?.secondary}
                  />
                )}

                </div>

            </div>
        </header>
      )
    }


/* ===========================================
 * Desktop Menu Item
 * =========================================== */

const renderMenuItem = (item: MenuItem, gettingStarted: GettingStarted) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger className="hover:text-brand-ink">
          {item.title}
        </NavigationMenuTrigger>

        <NavigationMenuContent className="w-5xl p-4">
          <div className="grid grid-cols-[2fr_1fr] gap-2">
            {/* ===========================================
            * PRODUCTS
            * =========================================== */}
            <div className="grid grid-cols-2 gap-x-2">
                {item.items.map((subItem) => (
                    <NavigationMenuLink
                      key={subItem.title}
                      closeOnClick
                      render={<Link href={subItem.url} />}
                      className="
                          w-full
                          rounded-lg
                          p-4
                          transition-colors
                          hover:bg-brand/10
                          hover:ring ring-brand/50
                      "
                      >
                      <SubMenuLink item={subItem} />
                    </NavigationMenuLink>
                ))}
            </div>

            {/* ===========================================
            * GETTING STARTED
            * =========================================== */}
            <div className="rounded-xl border border-border/50 bg-accent/50 p-3">

                <div className="overflow-hidden rounded-md">
                    <Image
                      sizes="310px"
                      src={gettingStarted.image}
                      alt={gettingStarted.imageAlt}
                      className="h-auto w-full object-cover"
                    />
                </div>

                <div className="mt-4">
                    <p className="font-heading text-lg font-semibold">
                        {gettingStarted.title}
                    </p>

                    <p className="mt-2 text-sm font-medium leading-tight text-muted-foreground">
                        {gettingStarted.description}
                    </p>

                    <Link href="/contact"
                        className={cn(
                            buttonVariants({ size: 'lg' }),
                            'mt-4 w-full'
                        )}
                    >
                        Contact Sales
                    </Link>
                </div>

            </div>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    )
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        render={<Link href={item.url} />}
        className="
          group inline-flex w-max
          items-center justify-center
          px-4 py-2
          text-base font-medium
          transition-colors
          hover:bg-transparent
          hover:text-brand-ink
        "
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

const SubMenuLink = ({ item }: { item: MenuItem }) => {
  return (
    <div className="flex flex-col justify-start gap-1">
      <p className="font-heading text-sm font-semibold leading-tight">
        {item.title}
      </p>

      {item.description && (
        <p className="text-sm font-medium leading-tight text-muted-foreground">
          {item.description}
        </p>
      )}
    </div>
  )
}

export { Navbar }
