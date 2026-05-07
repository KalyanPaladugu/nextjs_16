import type { Metadata } from 'next';

export const metadata: Metadata = {
  title:{
    default: "Kalyan NextJS Practice",
    template: "%s | Kalyan NextJS Practice"
  },
  description: "Learn Web Development, Programming, and Tech with Kalyan NextJS Practice. Explore tutorials, guides, and insights to enhance your coding skills and stay updated with the latest in technology.",
  openGraph:{
    siteName: "Kalyan NextJS Practice",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
   <html lang="en" suppressHydrationWarning>
  <body suppressHydrationWarning>
    {children}
  </body>
</html>
  )
}