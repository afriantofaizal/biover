# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Form endpoints

The site is a static export, so the contact and license forms post to external
endpoints. Copy `.env.example` to `.env.local`, fill in both URLs, and rebuild.
Until an endpoint is set, its form tells visitors it is unavailable and offers
email instead.
