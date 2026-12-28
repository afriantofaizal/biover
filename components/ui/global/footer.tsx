'use client'

import * as React from 'react'
import { useTheme } from "next-themes";
import Link from 'next/link'
import { Logo } from '@/components/ui/global/logo'
import { cn } from "@/src/lib/utils";
import { ThemeToggleButton, useThemeTransition, }from '@/components/ui/theme-toggle';

interface FooterLink {
  name: string;
  href: string;
}
interface FooterSection {
  title: string;
  links: FooterLink[];
}
interface FooterProps {
  description?: string
  copyright?: string
  sections?: FooterSection[]
  className?: string
}

const Footer = ({
    description = 'We are an independent provider of trusted biometric solutions for governments and enterprises.',

    sections = [
        {
        title: "Products",
            links: [
                { name: "Biometric Registration Kit", href: "/products/biometric-registration-kit" },
                { name: "Biometric Identification Kit", href: "/products/biometric-identification-kit" },
                { name: "Biover ABIS", href: "/products/biover-abis" },
                { name: "AFIS/ABIS for Criminal Investigation", href: "/products/afis-abis-for-criminal-investigation" },
                { name: "Super Biover Matcher 8.8", href: "/products/super-biover-matcher-88" },
                { name: "Super Biover Matcher 4.2", href: "/products/super-biover-matcher-42" },
                { name: "ADINT Mass Collection", href: "/products/adint-mass-collection" },
                { name: "ADINT Data Optimization", href: "/products/adint-data-optimization" },
            ],
        },
        {
        title: "Company",
            links: [
                { name: "Solutions", href: "/solutions" },
                { name: "About Us", href: "/about-us" },
                { name: "Contact Sales", href: "/contact" },
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms of Use", href: "/terms-of-use" },
            ],
        },
    ],

    copyright = '© 2026 Biover. All rights reserved',

  className,
}: FooterProps) => {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);
    const { setTheme } = useTheme()
    const { startTransition } = useThemeTransition()

    React.useEffect(() => {
    setMounted(true);
    }, []);

    const MAX_SECTIONS = 2;
    const visibleSections = (sections ?? []).slice(0, MAX_SECTIONS);

    const toggleTheme = () => {
  startTransition(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  })
}

        return (
        <footer className={cn("pt-8 lg:pt-32 pb-8 border border-t-brand/20 bg-surface/50", className)}>
            <div className='mx-auto px-6 md:px-24 lg:px-40'>
                <div>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                        <div className='max-w-sm mb-8 lg:mb-0'>
                            <div className='flex items-center lg:justify-start'>
                                {/* Logo */}
                                <Link href="/" className="flex items-center gap-2">
                                    <Logo className="max-h-12" sizes="184px" />
                                </Link>
                            </div>
                            <p className="mt-8 font-medium">
                                {description}
                            </p>
                        </div>
                        <div className='grid grid-cols-2 gap-8'>
                            {visibleSections.map((section, sectionIdx) => (
                                <div key={sectionIdx}>
                                    <h2 className="mb-4 text-sm font-semibold tracking-tight">
                                        {section.title}
                                    </h2>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                    {section.links.map((link, linkIdx) => (
                                        <li
                                        key={linkIdx}
                                        className="font-medium hover:text-brand-ink transition-colors"
                                        >
                                        <Link href={link.href}>{link.name}</Link>
                                        </li>
                                    ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-8 flex justify-between gap-4 border-t border-border pt-8">
                        <p className='text-sm font-medium text-muted-foreground'>{copyright}</p>
                        <ThemeToggleButton
                            theme={mounted && resolvedTheme === "light" ? "light" : "dark"}
                            onClick={toggleTheme}
                            variant="circle-blur"
                            start="bottom-right"
                        />
                    </div>  
                </div>
            </div>
        </footer>
    );
}

export { Footer };