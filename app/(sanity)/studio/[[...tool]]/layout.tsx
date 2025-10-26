import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "NextZen Portfolio Studio ",
  description: "NextZen Portfolio Studio",
}

const SanityStudioLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

export default SanityStudioLayout
