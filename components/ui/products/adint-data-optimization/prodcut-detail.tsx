'use client'

import Image, { StaticImageData } from 'next/image'
import assets from '@/src/assets/assets';
import { IconBolt, IconClipboardText } from '@tabler/icons-react';
import { FadeIn, FadeUp, Stagger, } from '@/components/motion/'

interface ProductCapability {
  title: string
}

interface ProductUseCase {
  title: string
}

interface ProductSectionData {
  image: {
    src: StaticImageData
    alt: string
  }
  overview: string
  capabilities: ProductCapability[]
  useCases: ProductUseCase[]
}

interface ProductAdintDataOptimizationProps {
  product?: ProductSectionData
}

type Props = Partial<ProductAdintDataOptimizationProps>

const defaultProduct: ProductSectionData = {
    image: {
        src: assets.adint_data_optimization1,
        alt: 'ADINT Data Optimization',
    },
    overview: 'ADINT Data Optimization applies machine learning and entity resolution to raw advertising intelligence, producing high-confidence identity profiles and risk signals. Deduplicates device graphs, resolves cross-device identities, and enriches profiles with behavioral and demographic attributes for downstream fraud prevention and identity verification systems.',
    capabilities: [
        {
        title: 'Multi-device identity graph resolution',
        },
        {
        title: 'Behavioral segmentation engine',
        },
        {
        title: 'Anomaly detection and synthetic ID flagging',
        },
        {
        title: 'Demographic and interest inference',
        },
        {
        title: 'Privacy-preserving data normalization',
        },
        {
        title: 'RESTful API with sub-second response',
        },
    ],
    useCases: [
        {
        title: 'Advanced fraud prevention',
        },
        {
        title: 'Enhanced KYC/AML',
        },
        {
        title: 'Threat intelligence feeds',
        },
        {
        title: 'Identity proofing services',
        },
    ],
}

const ProductAdintDataOptimization = (props: Props) => {
    const { product } = {
    product: defaultProduct,
    ...props,
  }

  if (!product) return null

  return (
    <section className='relative overflow-hidden pb-24 md:pb-32'>
        <div className='mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12'>

            {/* =================================================
            * PRODUCT OVERVIEW
            * ================================================= */}
            <Stagger className="w-full" stagger={0.16} delay={0.05} >

                {/* EYEBROW */}
                <FadeUp duration={0.7} distance={24} >
                    <div className="mb-6">
                        <h2
                            className="
                                text-2xl
                                font-semibold
                                text-gradient-brand
                            "
                            >
                            Product Overview
                        </h2>
                    </div>
                </FadeUp>

                {/* OVERVIEW */}
                <FadeUp duration={0.8} distance={28} >
                    <p className="max-w-5xl text-base font-medium leading-tight md:text-lg text-balance">
                        {product.overview}
                    </p>
                </FadeUp>

            </Stagger>

            <div className='flex flex-col gap-8 justify-items-center lg:flex-row lg:gap-12'>

                {/* =====================================================
                * PRODUCT IMAGE
                * ===================================================== */}
                  <FadeIn
                  duration={1.1} delay={0.15}
                  className="flex w-full items-center justify-center lg:w-1/2">
                      <div className="relative w-full">
                          <Image
                              src={product.image.src}
                              alt={product.image.alt}
                              className="h-auto w-full object-contain rounded-3xl"
                              sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                      </div>
                  </FadeIn>

                {/* =====================================================
                * PRODUCT INFORMATION
                * ===================================================== */}
                <div className="w-full lg:w-1/2">

                    {/* =================================================
                    * KEY CAPABILITIES
                    * ================================================= */}
                    <Stagger
                    stagger={0.12} delay={0.05}
                    className="mt-14">

                        {/* HEADER */}
                        <FadeUp duration={0.7} distance={24} >
                            <div className="mb-5 flex items-center gap-3 text-brand-ink">
                                <IconBolt
                                size={20}
                                stroke={1.5}
                                />

                                <h3 className="font-sans font-medium uppercase tracking-wide">
                                    Key Capabilities
                                </h3>
                            </div>
                        </FadeUp>


                        {/* CAPABILITY LIST */}

                        <Stagger
                        stagger={0.1} delay={0.05}
                        className="flex flex-col gap-4">
                            {product.capabilities.map((capability, index) => (
                                <FadeUp key={`${capability.title}-${index}`} duration={0.65} distance={20} >
                                    <div
                                        className="
                                        flex
                                        min-h-12
                                        items-center
                                        gap-3
                                        rounded-lg
                                        border
                                        border-brand/40
                                        px-4
                                        py-3
                                        transition-colors
                                        hover:border-brand/60
                                        "
                                    >

                                        <span className="text-sm md:text-base font-medium">
                                            {capability.title}
                                        </span>
                                    </div>
                                </FadeUp>
    
                            ))}
                        </Stagger>
                    </Stagger>

                    {/* =================================================
                    * USE CASES
                    * ================================================= */}
                    <Stagger
                    stagger={0.12} delay={0.05}
                    className="mt-14">

                        {/* HEADER */}
                        <FadeUp duration={0.7} distance={24} >
                            <div className="mb-5 flex items-center gap-3 text-brand-ink">
                                <IconClipboardText
                                size={20}
                                stroke={1.5}
                                />

                                <h3 className="font-sans font-medium uppercase tracking-wide">
                                    Use Cases
                                </h3>
                            </div>
                        </FadeUp>

                        {/* USE CASE LIST */}
                        <Stagger
                        stagger={0.1} delay={0.05}
                        className="flex flex-wrap gap-4 space-y-4">
                            {product.useCases.map((useCase, index) => (
                                <FadeUp key={`${useCase.title}-${index}`} duration={0.65} distance={16} >
                                    <span
                                        className="
                                        rounded-lg
                                        bg-surface
                                        border
                                        border-border
                                        px-3.5
                                        py-2.5
                                        text-sm
                                        font-medium
                                        transition-colors
                                        hover:border-brand/60
                                        "
                                    >
                                        {useCase.title}
                                    </span>
                                </FadeUp>

                            ))}
                        </Stagger>
                    </Stagger>

                </div>

            </div>
        </div>
    </section>
  )
}

export { ProductAdintDataOptimization }