'use client'

import Link from 'next/link'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Logo } from '@/components/ui/global/logo'
import type { MenuItem, NavButton } from '@/components/ui/global/navbar'
import { cn } from '@/src/lib/utils'

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  menu: MenuItem[]
  action?: NavButton
}

const MobileMenu = ({ open, onOpenChange, menu, action }: MobileMenuProps) => {
  const close = () => onOpenChange(false)

  return (
    <Drawer showSwipeHandle open={open} onOpenChange={onOpenChange}>
      <DrawerContent>

        <DrawerHeader className='p-6'>
          <DrawerTitle>
            <Link
              href="/"
                  onClick={close}
              className="flex items-center gap-2"
            >
              <Logo />
            </Link>
          </DrawerTitle>
        </DrawerHeader>

        <div className="flex-1 scroll-fade overflow-y-auto p-6">

          <Accordion className="flex w-full flex-col gap-4">
            {menu.map((item) => (
              renderMobileMenuItem(item, close)
            ))}
          </Accordion>

        </div>

        <DrawerFooter>
          {action && (
            <Link
              href={action.url}
              onClick={close}
              className={cn(
                buttonVariants({ size: 'lg' }),
                'mt-6 w-full'
              )}
            >
              {action.text}
            </Link>
          )}
          <DrawerClose render={<Button variant="outline">Close</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/* ===========================================
 * Mobile Menu Item
 * =========================================== */

const renderMobileMenuItem = (item: MenuItem, close: () => void) => {
  if (item.items) {
    return (
      <AccordionItem
        key={item.title}
        value={item.title}
        className="border-b-0"
      >
        <AccordionTrigger
          className="
            py-0
            font-sans
            font-semibold
            hover:no-underline
            hover:text-brand-ink
          "
        >
          {item.title}
        </AccordionTrigger>

        <AccordionContent className="mt-2 pb-0">
          <div className="flex flex-col">
            {item.items.map((subItem) => (
              <Link
                key={subItem.title}
                href={subItem.url}
                onClick={close}
                className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-brand/10 hover:border border-brand/50 no-underline!"
              >
                {subItem.title}
              </Link>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    )
  }

  return (
    <Link
      key={item.title}
      href={item.url}
      onClick={close}
      className="
        text-md
        font-semibold
        transition-colors
        hover:text-brand-ink
      "
    >
      {item.title}
    </Link>
  )
}

export { MobileMenu }
