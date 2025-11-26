"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Bell,
  Clock,
  Calendar,
  Shield,
  Lock,
  Zap,
  CheckCircle,
  Eye,
  Copy,
  Check,
  X,
} from "lucide-react"

// Screen 1: Dashboard Preview
const DashboardScreen = () => {
  return (
    <div className="relative h-auto rounded-xl overflow-hidden border border-gray-200 bg-white shadow-2xl text-gray-900">
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <div className="text-left">
          <h2 className="text-2xl font-bold text-gray-900">Good morning, Ronald.</h2>
          <p className="text-sm text-gray-500">Here's your health overview for today</p>
        </div>
        <Bell className="w-6 h-6 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <div className="p-6 rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">Your scheduled visits</p>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-md p-4 bg-white">
              <p className="font-medium text-gray-900">Dr. Evelyn Reed</p>
              <p className="text-sm text-gray-500">St. Jude's Hospital</p>
              <div className="flex items-center text-sm text-gray-500 mt-2">
                <Clock className="w-4 h-4 mr-1" />
                <span>November 15, 2025</span>
                <span className="mx-2">•</span>
                <span>2:00 PM</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-md p-4 bg-white">
              <p className="font-medium text-gray-900">Dr. Michael Chen</p>
              <p className="text-sm text-gray-500">City Medical Center</p>
              <div className="flex items-center text-sm text-gray-500 mt-2">
                <Clock className="w-4 h-4 mr-1" />
                <span>November 22, 2025</span>
                <span className="mx-2">•</span>
                <span>10:30 AM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Latest Activity</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">Recent updates to your account</p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-gray-900">New lab result added from City Clinic</p>
                <p className="text-sm text-gray-500">Oct 30, 2025</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-sky-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-gray-900">Dr. Smith's access request is pending</p>
                <p className="text-sm text-gray-500">Oct 28, 2025</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-gray-900">Your prescription was updated</p>
                <p className="text-sm text-gray-500">Oct 25, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 pt-0">
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
          <Eye className="w-4 h-4" /> View My Records
        </Button>
        <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white gap-2">
          <Shield className="w-4 h-4" /> Grant Access
        </Button>
      </div>
    </div>
  )
}

// Screen 2: DID Health Wallet
const DIDWalletScreen = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText("did:ronald:medical:2025:1847:5a8f9c2e1b3d7f4a")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative h-auto rounded-xl overflow-hidden border border-gray-200 bg-white shadow-2xl text-gray-900">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">My DID Health Wallet</h2>
        <p className="text-sm text-gray-500">Manage your digital identity and verifiable credentials</p>
      </div>

      <div className="p-6 space-y-4">
        {/* Your Unique DID */}
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Your Unique DID Address</h3>
          <p className="text-sm text-gray-500 mb-3">Decentralized Identifier for your health records</p>

          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-md p-3">
            <code className="flex-1 text-sm text-gray-700 font-mono break-all">
              0xb951bc79c4a319bde967e74d234d457497f75c90
            </code>
            <button onClick={handleCopy} className="flex-shrink-0 p-2 hover:bg-blue-50 rounded transition-colors">
              {copied ? <Check className="w-4 h-4 text-blue-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
            </button>
          </div>
        </div>

        {/* Manage Verifiable Credentials */}
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Manage Verifiable Credentials</h3>
          <p className="text-sm text-gray-500 mb-3">Your digital credentials and certificates</p>

          <div className="space-y-3">
            {/* Credential 1 */}
            <div className="bg-white border border-gray-200 rounded-md p-3 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 text-left">Proof of Vaccination</p>
                <p className="text-sm text-gray-500">Issued by WHO • Oct 2024</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="text-sm bg-transparent hover:bg-blue-50">
                  View
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Shield className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Credential 2 */}
            <div className="bg-white border border-gray-200 rounded-md p-3 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 text-left">Health Insurance Card</p>
                <p className="text-sm text-gray-500">Issued by MyHealth Insurance Co • Jan 2025</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="text-sm bg-transparent hover:bg-blue-50">
                  View
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Shield className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Screen 3: Pending Access Requests
const AccessRequestsScreen = () => {
  return (
    <div className="relative h-auto rounded-xl overflow-hidden border border-gray-200 bg-white shadow-2xl text-gray-900">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Pending Access Requests</h2>
        <p className="text-sm text-gray-500">Review and approve or deny data access requests</p>
      </div>

      <div className="p-6 space-y-4">
        {/* Request 1 */}
        <div className="border-2 border-blue-500 rounded-lg p-5 bg-white">
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-gray-900">Dr. Angela Martinez</h3>
            <p className="text-sm text-gray-500">Cardiology Specialists Clinic</p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-md p-3 mb-4">
            <p className="text-sm text-gray-700">Review your cardiovascular history for upcoming consultation</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
              <CheckCircle className="w-4 h-4" /> Accept
            </Button>
            <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 gap-2 bg-transparent">
              <X className="w-4 h-4" /> Deny
            </Button>
          </div>
        </div>

        {/* Request 2 */}
        <div className="border-2 border-blue-500 rounded-lg p-5 bg-white">
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-gray-900">Dr. James Wilson</h3>
            <p className="text-sm text-gray-500">St. Jude's Hospital</p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-md p-3 mb-4">
            <p className="text-sm text-gray-700">Access lab results for diagnostic evaluation</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
              <CheckCircle className="w-4 h-4" /> Accept
            </Button>
            <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 gap-2 bg-transparent">
              <X className="w-4 h-4" /> Deny
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main Carousel Component
export const DashboardCarousel = () => {
  const [currentScreen, setCurrentScreen] = useState(0)

  const screens = [
    { component: <DashboardScreen />, title: "Dashboard" },
    { component: <DIDWalletScreen />, title: "DID Wallet" },
    { component: <AccessRequestsScreen />, title: "Access Requests" },
  ]

  const nextScreen = () => {
    setCurrentScreen((prev) => (prev + 1) % screens.length)
  }

  const prevScreen = () => {
    setCurrentScreen((prev) => (prev - 1 + screens.length) % screens.length)
  }

  return (
    <div className="relative">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentScreen * 100}%)` }}
        >
          {screens.map((screen, index) => (
            <div key={index} className="w-full flex-shrink-0">
              {screen.component}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <Button variant="outline" size="icon" onClick={prevScreen} className="rounded-full bg-white hover:bg-blue-50">
          <ChevronLeft className="w-5 h-5" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex gap-2">
          {screens.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentScreen(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentScreen ? "bg-blue-600 w-8" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        <Button variant="outline" size="icon" onClick={nextScreen} className="rounded-full bg-white hover:bg-blue-50">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Screen Title */}
      <div className="text-center mt-4">
        <p className="text-sm font-medium text-gray-600">{screens[currentScreen].title}</p>
      </div>
    </div>
  )
}
