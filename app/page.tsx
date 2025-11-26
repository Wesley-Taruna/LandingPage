"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Calendar, Lock, Zap, CheckCircle, Users, Bell } from "lucide-react"
import Threads from "@/components/threads"
import { AuthModal } from "@/components/auth-modal"
import { DashboardCarousel } from "@/components/dashboard-carousel"

// Component to simulate the new secure, data-rich dashboard for the Hero section preview
const DashboardPreview = () => {
  return (
    <div className="relative h-auto rounded-xl overflow-hidden border border-border bg-card shadow-2xl transition-all duration-500 hover:shadow-primary/50 text-foreground">
      {/* Dashboard Header */}
      <div className="flex justify-between items-center p-6 border-b border-border">
        <div className="text-left">
          <h2 className="text-2xl font-bold">Good morning, Ronald.</h2>
          {/* Note: muted-foreground kept here for subtle secondary text */}
          <p className="text-sm text-muted-foreground">Here's your health overview for today</p>
        </div>
        <Bell className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        {/* Upcoming Appointments Card */}
        <div className="p-6 rounded-lg border border-border bg-background shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Upcoming Appointments</h3>
          </div>
          {/* Note: muted-foreground kept here for subtle secondary text */}
          <p className="text-sm text-muted-foreground mb-4">Your scheduled visits</p>

          <div className="space-y-4">
            {/* Appointment 1 */}
            <div className="border border-border rounded-md p-4">
              <p className="font-medium">Dr. Evelyn Reed</p>
              <p className="text-sm text-muted-foreground">St. Jude's Hospital</p>
              <div className="flex items-center text-sm text-muted-foreground mt-2">
                <Calendar className="w-4 h-4 mr-1" />
                <span>November 15, 2025</span>
                <span className="mx-2">•</span>
                <span>2:00 PM</span>
              </div>
            </div>

            {/* Appointment 2 */}
            <div className="border border-border rounded-md p-4">
              <p className="font-medium">Dr. Michael Chen</p>
              <p className="text-sm text-muted-foreground">City Medical Center</p>
              <div className="flex items-center text-sm text-muted-foreground mt-2">
                <Calendar className="w-4 h-4 mr-1" />
                <span>November 22, 2025</span>
                <span className="mx-2">•</span>
                <span>10:30 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Activity Card */}
        <div className="p-6 rounded-lg border border-border bg-background shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold">Latest Activity</h3>
          </div>
          {/* Note: muted-foreground kept here for subtle secondary text */}
          <p className="text-sm text-muted-foreground mb-4">Recent updates to your account</p>

          <div className="space-y-4">
            {/* Activity Item 1 */}
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium">New lab result added from City Clinic</p>
                <p className="text-sm text-muted-foreground">Oct 30, 2025</p>
              </div>
            </div>

            {/* Activity Item 2 */}
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium">Dr. Smith's access request is pending</p>
                <p className="text-sm text-muted-foreground">Oct 28, 2025</p>
              </div>
            </div>

            {/* Activity Item 3 */}
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium">Your prescription was updated</p>
                <p className="text-sm text-muted-foreground">Oct 25, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Footer Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 pt-0">
        <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white gap-2">
          <ArrowRight className="w-4 h-4" /> View My Records
        </Button>
        <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white gap-2">
          <Shield className="w-4 h-4" /> Grant Access
        </Button>
      </div>
    </div>
  )
}

// Component to handle the custom Tailwind config safely using dangerouslySetInnerHTML
const TailwindConfig = () => {
  const configScript = `
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        border: "hsl(214.3 31.8% 91.4%)",
                        input: "hsl(214.3 31.8% 91.4%)",
                        ring: "hsl(222.2 84% 4.9%)",
                        background: "hsl(0 0% 100%)",
                        foreground: "hsl(210 85% 25%)", 
                        primary: {
                            DEFAULT: "hsl(210 90% 45%)", 
                            foreground: "hsl(0 0% 100%)",
                        },
                        secondary: {
                            DEFAULT: "hsl(210 40% 96.1%)",
                            foreground: "hsl(222.2 47.4% 11.2%)",
                        },
                        accent: {
                            DEFAULT: "hsl(200 98% 39%)",
                            foreground: "hsl(0 0% 100%)",
                        },
                        muted: {
                            DEFAULT: "hsl(210 40% 96.1%)",
                            foreground: "hsl(215.4 16.3% 46.9%)", 
                        },
                        card: {
                            DEFAULT: "hsl(0 0% 100%)",
                            foreground: "hsl(210 85% 25%)", 
                        },
                    },
                },
            },
        };
    `

  return (
    <>
      {/* Load Tailwind CDN */}
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Inject the config object safely */}
      <script dangerouslySetInnerHTML={{ __html: configScript }} />
    </>
  )
}

export default function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Configuration components now placed at the top of the body */}
      <TailwindConfig />

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/design-mode/Biru%20dan%20Abu%20Gradien%20Modern%20Minimalis%20Presentasi%20Proposal%20Bisnis.png"
              alt="Vitalis Logo"
              className="object-contain w-14 h-14"
            />
            {/* </CHANGE> */}
            <span className="text-xl font-bold">Vitalis</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">
              Features
            </a>
            <a href="#benefits" className="hover:text-primary transition-colors">
              Benefits
            </a>
            <a href="#trust" className="hover:text-primary transition-colors">
              Trusted By
            </a>
            <a href="#Documentation" className="hover:text-primary transition-colors">
              Documentation
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="text-sm bg-transparent hover:bg-blue-50"
              onClick={() => setIsAuthModalOpen(true)}
            >
              Sign In
            </Button>
            <a href="https://vitaliswallet.vercel.app">
              <Button className="text-white hover:bg-blue-700 text-sm bg-blue-600">Get Started</Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-32 bg-white">
        <div className="absolute inset-0 -z-20">
          <Threads
            color={[0.6, 0.6, 0.6]}
            amplitude={1}
            distance={0}
            enableMouseInteraction={true}
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-3 py-1 border rounded-full border-cyan-500 bg-card">
            <span className="text-sm font-medium text-stone-900">Your Health, Your Data, Your Control</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
            Healthcare Reimagined with <span className="text-blue-600">Blockchain</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Take complete control of your medical records. Book appointments seamlessly. Manage your digital health
            identity with our blockchain-powered DID wallet. Grant and revoke access with one click.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="https://vitaliswallet.vercel.app">
              <Button size="lg" className="text-primary-foreground hover:bg-blue-700 gap-2 bg-blue-600">
                Launch App <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent hover:bg-blue-600">
              Whitepaper <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <DashboardCarousel />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage your health data securely and independently
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-border bg-card shadow-lg hover:shadow-xl hover:border-primary/50 transition-all duration-300 group cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Appointments</h3>
              <p className="text-muted-foreground mb-4">
                Book appointments at available hospitals in real-time. View doctor availability, specialties, and
                receive instant confirmations.
              </p>
              <div className="text-sm text-blue-600 font-medium flex items-center gap-1">
                Learn more <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div className="p-8 rounded-xl border border-border bg-card shadow-lg hover:shadow-xl hover:border-sky-500/50 transition-all duration-300 group cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4 group-hover:bg-sky-200 transition-colors">
                <Shield className="w-6 h-6 text-sky-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">DID Health Wallet</h3>
              <p className="text-muted-foreground mb-4">
                Store your unique Decentralized Identifier. Manage verifiable credentials, vaccination records, and
                health insurance documents.
              </p>
              <div className="text-sm text-sky-600 font-medium flex items-center gap-1">
                Learn more <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div className="p-8 rounded-xl border border-border bg-card shadow-lg hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <Lock className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Data Consent Control</h3>
              <p className="text-muted-foreground mb-4">
                You decide who accesses your medical records. Grant or revoke access to healthcare providers, insurers,
                and researchers instantly.
              </p>
              <div className="text-sm text-blue-700 font-medium flex items-center gap-1">
                Learn more <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Why Choose Vitalis?</h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Complete Privacy",
                    desc: "Your data stays yours. No central authority controls your health information.",
                  },
                  {
                    title: "Instant Access Revocation",
                    desc: "Remove access to any healthcare provider or organization with a single click.",
                  },
                  {
                    title: "Interoperable Records",
                    desc: "Your medical history follows you across hospitals, clinics, and providers seamlessly.",
                  },
                  {
                    title: "Verifiable Credentials",
                    desc: "Share proof of vaccination, insurance, or medical history with cryptographic verification.",
                  },
                  {
                    title: "24/7 Availability",
                    desc: "Access your records anytime, anywhere. Book appointments around the clock.",
                  },
                  {
                    title: "Enterprise Security",
                    desc: "Blockchain-backed security ensures your health data is immutable and tamper-proof.",
                  },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 pt-10 md:pt-0">
              <div className="p-6 rounded-xl border border-border bg-background/50 backdrop-blur shadow-md">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Lightning Fast</h4>
                    <p className="text-sm text-muted-foreground">
                      Access records instantly with blockchain's speed and efficiency
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background/50 backdrop-blur shadow-md">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Patient Empowered</h4>
                    <p className="text-sm text-muted-foreground">
                      You maintain full control and ownership of your digital health identity and records
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background/50 backdrop-blur shadow-md">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Cryptographically Secure</h4>
                    <p className="text-sm text-muted-foreground">
                      Enterprise-grade, blockchain-secured encryption protects your information from compromise
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="trust" className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Trusted by Healthcare Leaders</h2>
            <p className="text-lg text-muted-foreground">
              Biggest Hospital and insurance companies in Indonesia trust Vitalis to secure their data exchange
            </p>
          </div>

          {/* First Row - Hospital Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mb-12">
            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/Eka_Hospital_logo.png"
                alt="Mayapada Hospital"
                className="h-full object-contain w-40"
              />
            </div>

            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/InCollage_20240219_093722559-1491662035.png.webp"
                alt="Rumah Sakit Pondok Indah Group"
                className="h-full object-contain w-56"
              />
            </div>

            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/Logo%20Bethsaida%20Hospitals%20With%20Heart%20Feb18-01.png"
                alt="Bethsaida Hospital"
                className="h-full object-contain opacity-100 w-52"
              />
            </div>

            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/nbxlykdt8hlrmwgls7e1.png"
                alt="Rumah Sakit St. Carolus"
                className="h-full object-contain"
              />
            </div>
          </div>

          {/* Second Row - Insurance Company Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/Allianz-logo.png"
                alt="Allianz Insurance"
                className="h-full object-contain"
              />
            </div>

            <div className="h-32 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src="/images/design-mode/aia-logo-png_seeklogo-172251.png"
                alt="AIA Group Insurance"
                className="h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-r from-blue-50 to-sky-50 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Ready to Take Control?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of patients who are securing their health data today and experiencing the power of DID
            technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="https://vitaliswallet.vercel.app">
              <Button
                size="lg"
                className="bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transition-shadow"
              >
                Sign In as Patient
              </Button>
            </a>
            <a href="/medical-centre/login">
              <Button
                size="lg"
                className="bg-sky-600 text-white hover:bg-sky-700 shadow-md hover:shadow-lg transition-shadow"
              >
                Sign In as Medical Centre
              </Button>
            </a>
          </div>
          <Button size="lg" variant="outline" className="shadow-md hover:shadow-lg transition-shadow bg-transparent">
            Schedule Demo
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg text-primary-foreground flex items-center justify-center font-bold text-sm bg-sky-600">
                  V
                </div>
                <span className="font-bold">Vitalis</span>
              </div>
              <p className="text-sm text-muted-foreground">Blockchain healthcare for everyone</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 Vitalis. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
