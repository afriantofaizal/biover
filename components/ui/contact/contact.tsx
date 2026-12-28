'use client'

import * as React from 'react'
import { ContactForm } from '@/components/ui/contact/contact-form'
import Link from 'next/link'
import { SUPPORT_EMAIL } from '@/src/lib/site'
import { Separator } from "@/components/ui/separator"
import { FadeIn, FadeUp, Stagger } from '@/components/motion/'

interface ContactInfo {
  label: string
  value: string
  href?: string
}
interface ContactBasicProps {
    eyebrow: string
    heading: string
    highlight: string
    description: string
    contactInfo: ContactInfo[]
}

interface ContactProps extends ContactBasicProps {}

type Props = Partial<ContactProps>

const defaultProps: ContactBasicProps = {
    eyebrow: 'get in touch',
    heading: "Let’s build a world of instant trust.",
    highlight: 'instant trust.',
    description: 'Drop us a line, we will contact you within 24 hours',
    contactInfo: [
        {
            label: 'Head Quarters',
            value: '2753 Waverly Drive Los Angeles, California, 90039',
        },
        {
            label: 'Branch Office',
            value: '23 Neil Road, Singapore 088815',
        },
        {
            label: 'Email Address',
            value: SUPPORT_EMAIL,
            href: `mailto:${SUPPORT_EMAIL}`
        },
    ],
}

const Contact = (props: Props) => {
    const {
        eyebrow,
        heading,
        highlight,
        description,
        contactInfo,
        } = {
        ...defaultProps,
        ...props,
    }

    return (
        <section className="relative overflow-hidden py-32 md:py-48">
            <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
                <div className="mx-auto grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2">

                    {/* =====================================================
                    * CONTENT
                    * ===================================================== */}
                    <Stagger enter
                        stagger={0.18} delay={0.05}
                        className="mb-16 flex w-full flex-col items-start text-left"
                    >

                        {/* EYEBROW */}
                        <FadeUp duration={0.7} distance={24} >
                            <div className="mb-6 flex flex-col items-center gap-1.5">
                                <span className="h-px w-32 bg-linear-to-r from-transparent via-brand to-transparent translate-x-3" />
                                    <span
                                        className="
                                            text-lg
                                            font-medium
                                            uppercase
                                            text-brand-ink
                                        "
                                        >
                                        {eyebrow}
                                    </span>
                                <span className="h-px w-32 bg-linear-to-r from-transparent via-brand to-transparent -translate-x-3" />
                            </div>    
                        </FadeUp>

                        {/* TITLE */}
                        <FadeUp duration={0.8} distance={28} >
                            <h1 className="max-w-5xl text-4xl font-semibold lg:text-6xl leading-tight text-pretty">
                                {highlight
                                ? heading.split(highlight).map((part, index, parts) => (
                                    <React.Fragment key={index}>
                                    {part}

                                    {index < parts.length - 1 && (
                                        <span className="text-gradient-brand">
                                        {highlight}
                                        </span>
                                    )}
                                    </React.Fragment>
                                ))
                                : heading}
                            </h1>
                        </FadeUp>

                        {/* DESCRIPTION */}
                        <FadeUp duration={0.85} distance={28} >
                            <p
                            className="
                                mt-5
                                max-w-3xl
                                text-base
                                font-medium
                                text-muted-foreground
                                md:text-lg
                                text-balance
                            "
                            >
                            {description}
                            </p>
                        </FadeUp>

                    </Stagger>

                    {/* ===================================================
                     * CONTACT FORM
                     * =================================================== */}

                    <ContactForm />
                </div>
                <FadeIn duration={0.9} delay={0.15} >
                    <div className="mx-auto my-32 flex w-full items-center justify-center gap-4">
                        <span className="h-px w-full bg-linear-to-r from-transparent via-brand to-transparent" />
                    </div>
                </FadeIn>

                
                <Stagger
                stagger={0.2}
                delay={0.1}
                className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-3"
                >
                {contactInfo.map((contact, index) => (
                    <FadeUp
                    key={contact.label}
                    duration={0.8}
                    distance={36}
                    className="flex h-full"
                    >
                    <div className="flex w-full items-start">
                        {/* CONTACT CONTENT */}
                        <div className="flex w-full flex-col">
                        {contact.href ? (
                            <Link
                            href={contact.href}
                            className="flex flex-col transition-opacity duration-300 hover:opacity-80"
                            >
                            <p className="mb-2 font-medium text-muted-foreground">
                                {contact.label}
                            </p>

                            <p className="text-base text-pretty leading-tight lg:text-lg">
                                {contact.value}
                            </p>
                            </Link>
                        ) : (
                            <>
                            <p className="mb-2 font-medium text-muted-foreground">
                                {contact.label}
                            </p>

                            <p className="text-base text-pretty leading-tight lg:text-lg">
                                {contact.value}
                            </p>
                            </>
                        )}
                        </div>

                        {/* SEPARATOR */}
                        {index < contactInfo.length - 1 && (
                        <Separator
                            orientation="vertical"
                            className="hidden h-16 shrink-0 md:block"
                        />
                        )}
                    </div>
                    </FadeUp>
                ))}
                </Stagger>

            </div>
        </section>
    )
}

export { Contact }