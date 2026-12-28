'use client'

import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { FadeUp, Stagger } from '@/components/motion/'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Toaster } from '@/components/ui/sonner'
import { Textarea } from '@/components/ui/textarea'
import {
  failureReason,
  postJson,
  type RequestFailure,
} from '@/src/lib/post-json'
import { mailto } from '@/src/lib/site'
import {
  contactSchema,
  type ContactFormValues,
} from '@/src/lib/validations/contact'

const FAILURE_COPY: Record<RequestFailure, string> = {
  unconfigured: "This form can't send messages right now.",
  offline: 'You appear to be offline. Reconnect and try again.',
  timeout: "We didn't get a confirmation in time, so your message may not have arrived. Try again.",
  'rate-limited': 'Too many messages were sent. Wait a few minutes and try again.',
  rejected: "Your message wasn't accepted. Check your details and try again.",
  server: "Your message couldn't be sent. Try again.",
}

const emailDraft = (values: ContactFormValues) =>
  mailto(
    'Website enquiry',
    [
      `${values.message}\n`,
      values.name && `Name: ${values.name}`,
      values.company && `Company: ${values.company}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
    ]
      .filter(Boolean)
      .join('\n')
  )

const Required = () => (
  <span className="font-normal text-muted-foreground">(required)</span>
)

const ContactForm = () => {
  // State updates too late to stop a second submit in the same frame.
  const inFlight = React.useRef(false)
  const [failure, setFailure] = React.useState<{
    reason: RequestFailure
    values: ContactFormValues
  } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', company: '', email: '', phone: '', message: '' },
  })

  const onSubmit = async (values: ContactFormValues) => {
    if (inFlight.current) return
    inFlight.current = true
    setFailure(null)

    try {
      await postJson(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT, values)
      reset()
      toast.success('Message sent')
    } catch (error) {
      setFailure({ reason: failureReason(error), values })
    } finally {
      inFlight.current = false
    }
  }

  const fieldProps = (name: keyof ContactFormValues) => ({
    id: name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...register(name),
  })

  const fieldError = (name: keyof ContactFormValues) =>
    errors[name] && (
      <FieldError id={`${name}-error`}>{errors[name].message}</FieldError>
    )

  return (
    <Stagger stagger={0.12} delay={0.15} className="w-full">
      {/* Kept inside: Toaster renders an element, which would otherwise take
          its own column in the parent grid. */}
      <Toaster position="top-center" richColors />
      {/* method="post" keeps personal details out of the URL if the form is
          submitted before JavaScript is ready. */}
      <form
        method="post"
        noValidate
        onSubmit={(event) => handleSubmit(onSubmit)(event)}
        className="w-full"
        autoComplete="on"
      >
        <FieldSet>
          <FieldGroup>
            {/* Name & Company */}
            <FadeUp duration={0.7} distance={24}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    placeholder="Your name"
                    autoComplete="name"
                    {...fieldProps('name')}
                  />
                  {fieldError('name')}
                </Field>

                <Field>
                  <FieldLabel htmlFor="company">Company</FieldLabel>
                  <Input
                    placeholder="Company name"
                    autoComplete="organization"
                    {...fieldProps('company')}
                  />
                  {fieldError('company')}
                </Field>
              </div>
            </FadeUp>

            {/* Email & Phone */}
            <FadeUp duration={0.7} distance={24}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="email">
                    Email <Required />
                  </FieldLabel>
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-required
                    {...fieldProps('email')}
                  />
                  {fieldError('email')}
                </Field>

                <Field>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <Input
                    type="tel"
                    placeholder="e.g. +62 812 3456 7890"
                    autoComplete="tel"
                    {...fieldProps('phone')}
                  />
                  {fieldError('phone')}
                </Field>
              </div>
            </FadeUp>

            {/* Message */}
            <FadeUp duration={0.7} distance={24}>
              <Field>
                <FieldLabel htmlFor="message">
                  Message <Required />
                </FieldLabel>
                <Textarea
                  placeholder="Tell us how we can help..."
                  className="h-32"
                  autoComplete="off"
                  aria-required
                  {...fieldProps('message')}
                />
                {fieldError('message')}
              </Field>
            </FadeUp>

            {/* Submit */}
            <FadeUp duration={0.75} distance={20}>
              {failure && (
                <div
                  role="alert"
                  className="mb-4 rounded-lg border border-destructive/50 px-4 py-3 text-base font-medium"
                >
                  <p>{FAILURE_COPY[failure.reason]}</p>
                  <p className="mt-1">
                    You can also{' '}
                    <a
                      href={emailDraft(failure.values)}
                      className="underline underline-offset-4"
                    >
                      send this message by email
                    </a>
                    .
                  </p>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="mt-2 h-12 w-full uppercase"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </FadeUp>
          </FieldGroup>
        </FieldSet>
      </form>
    </Stagger>
  )
}

export { ContactForm }
