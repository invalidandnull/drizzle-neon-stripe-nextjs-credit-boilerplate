import Navbar from "@/components/sections/Navbar"
import Footer from "@/components/sections/Footer"
import Analytics from "@/components/analytics/Analytics"

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <head>
      <Analytics />
      </head>
      <Navbar />
      <main className="flex-grow mt-[73px]">
        {children}
      </main>
      <Footer />
    </div>
  )
} 