'use client'

import { ContactForm } from '@/components/ui/contact/contact-form'
import { FadeUp, Stagger } from '@/components/motion/'

interface GetInTouchBasicProps {
    eyebrow?: string
    title?: string
    description?: string
}

interface GetInTouchProps extends GetInTouchBasicProps {}

type Props = Partial<GetInTouchProps>

const defaultProps: GetInTouchBasicProps = {
    eyebrow: 'Get in Touch',
    title: 'Start the Conversation',
    description: "Challenge or limitation facing your identity infrastructure? We’d love to explore how Biover can help you achieve breakthrough identity certainty at scale.",
}

const GetInTouchSection = (props: Props) => {
    const {
        eyebrow,
        title,
        description,
        } = {
        ...defaultProps,
        ...props,
    }

    return (
        <section className="relative overflow-hidden pb-24 md:pb-32">
            <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
                <div className="mx-auto grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2">

                    {/* =====================================================
                    * CONTENT
                    * ===================================================== */}
                    <Stagger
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
                            <h2
                                className="
                                font-heading
                                text-3xl
                                font-medium
                                tracking-tight
                                sm:text-4xl
                                md:text-5xl
                                "
                            >
                                {title}
                            </h2>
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
                
            </div>
        </section>
    )
}

export { GetInTouchSection }