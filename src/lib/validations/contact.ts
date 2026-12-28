// zod/mini is the same validator without the bundled locales (about 60 KB less).
import * as z from "zod/mini"

const optionalText = (max: number) =>
  z.string().check(
    z.trim(),
    z.maxLength(max, `Use ${max} characters or fewer.`)
  )

export const contactSchema = z.object({
  name: optionalText(100),

  company: optionalText(150),

  phone: optionalText(40),

  email: z.pipe(
    z.string().check(
      z.trim(),
      z.minLength(1, "Enter your email address."),
      z.maxLength(254, "Use 254 characters or fewer.")
    ),
    z.email("Enter a valid email address, like you@company.com.")
  ),

  message: z.string().check(
    z.trim(),
    z.minLength(10, "Message must be at least 10 characters long."),
    z.maxLength(5000, "Use 5,000 characters or fewer.")
  ),
})

export type ContactFormValues = z.infer<typeof contactSchema>
