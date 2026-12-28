const TIMEOUT_MS = 15_000

export type RequestFailure =
  | "unconfigured"
  | "offline"
  | "timeout"
  | "rate-limited"
  | "rejected"
  | "server"

export class RequestError extends Error {
  constructor(readonly reason: RequestFailure) {
    super(reason)
    this.name = "RequestError"
  }
}

/** POSTs JSON and resolves only on a 2xx response. Throws RequestError otherwise. */
export async function postJson(
  url: string | undefined,
  body: unknown
): Promise<unknown> {
  if (!url) throw new RequestError("unconfigured")

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    })

    if (response.status === 429) throw new RequestError("rate-limited")
    if (response.status >= 500) throw new RequestError("server")
    if (!response.ok) throw new RequestError("rejected")

    // The timer stays active here, so a stalled body also times out.
    const text = await response.text()
    try {
      return JSON.parse(text)
    } catch {
      return null
    }
  } catch (error) {
    if (error instanceof RequestError) throw error
    if (controller.signal.aborted) throw new RequestError("timeout")
    throw new RequestError(navigator.onLine ? "server" : "offline")
  } finally {
    clearTimeout(timer)
  }
}

export function failureReason(error: unknown): RequestFailure {
  return error instanceof RequestError ? error.reason : "server"
}
