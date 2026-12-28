'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  failureReason,
  postJson,
  type RequestFailure,
} from '@/src/lib/post-json'
import { mailto } from '@/src/lib/site'

const MAX_KEY_LENGTH = 200

type Result =
  | { status: 'valid'; product?: string }
  | { status: 'invalid' }
  | { status: 'failed'; reason: RequestFailure }

const FAILURE_COPY: Record<RequestFailure, string> = {
  unconfigured: "Online verification isn't available right now.",
  offline: 'You appear to be offline. Reconnect and try again.',
  timeout: 'The check took too long. Try again.',
  'rate-limited': 'Too many checks. Wait a few minutes and try again.',
  rejected: "This key couldn't be checked. Make sure it's typed correctly and try again.",
  server: "We couldn't check this key. Try again.",
}

/** Anything other than an explicit { valid: boolean } is a failure, never a verdict. */
function parseVerdict(data: unknown): Result {
  if (typeof data === 'object' && data !== null && 'valid' in data) {
    if (data.valid === false) return { status: 'invalid' }
    if (data.valid === true) {
      const product =
        'product' in data && typeof data.product === 'string'
          ? data.product
          : undefined
      return { status: 'valid', product }
    }
  }
  return { status: 'failed', reason: 'server' }
}

const LicenseForm = () => {
  // State updates too late to stop a second submit in the same frame.
  const inFlight = React.useRef(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [licenseKey, setLicenseKey] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [result, setResult] = React.useState<Result | null>(null)
  const [checking, setChecking] = React.useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (inFlight.current) return

    const key = licenseKey.trim()
    setResult(null)

    if (!key || key.length > MAX_KEY_LENGTH) {
      setError(
        key
          ? `License keys can't be longer than ${MAX_KEY_LENGTH} characters.`
          : 'Enter your license key.'
      )
      inputRef.current?.focus()
      return
    }

    inFlight.current = true
    setChecking(true)
    try {
      setResult(
        parseVerdict(
          await postJson(process.env.NEXT_PUBLIC_LICENSE_ENDPOINT, {
            licenseKey: key,
          })
        )
      )
    } catch (cause) {
      setResult({ status: 'failed', reason: failureReason(cause) })
    } finally {
      inFlight.current = false
      setChecking(false)
    }
  }

  const supportLink = (
    <a
      href={mailto('License key verification', `License key: ${licenseKey.trim()}`)}
      className="underline underline-offset-4"
    >
      email our team
    </a>
  )

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 text-left">
      <FieldLabel htmlFor="verification" className="mb-2 text-base">
        License key
      </FieldLabel>

      <div className="flex gap-4">
        <Field className="min-w-0">
          <Input
            ref={inputRef}
            id="verification"
            type="text"
            className="h-12 px-4 font-medium lg:text-lg"
            placeholder="Enter license key..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'verification-error' : undefined}
            value={licenseKey}
            readOnly={checking}
            onChange={(event) => {
              setLicenseKey(event.target.value)
              setError(null)
              setResult(null)
            }}
          />
        </Field>
        <Button
          type="submit"
          size="lg"
          className="h-12 px-8 uppercase"
          disabled={checking}
        >
          {checking ? 'Checking...' : 'Check'}
        </Button>
      </div>

      {error && (
        <FieldError id="verification-error" className="mt-2 text-base">
          {error}
        </FieldError>
      )}

      <div role="status" className="text-base font-medium wrap-break-word">
        {result?.status === 'valid' && (
          <p className="mt-4 rounded-lg border border-success bg-background px-4 py-3">
            This license key is valid
            {result.product ? ` for ${result.product}` : ''}.
          </p>
        )}
        {result?.status === 'invalid' && (
          <p className="mt-4 rounded-lg border border-destructive/60 bg-background px-4 py-3">
            This license key wasn&apos;t recognized. Check it for typos and try
            again, or {supportLink}.
          </p>
        )}
        {result?.status === 'failed' && (
          <p className="mt-4 rounded-lg border border-border bg-background px-4 py-3">
            {FAILURE_COPY[result.reason]} You can also {supportLink}.
          </p>
        )}
      </div>
    </form>
  )
}

export { LicenseForm }
