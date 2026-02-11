'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Home, Phone, Mail, Menu, Globe } from 'lucide-react'
import Image from 'next/image'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: '#home', label: 'Home', icon: Home },
    { href: '#about', label: 'About' },
    { href: '#team', label: 'Meet Our Team' },
    { href: '#services', label: 'Services' },
    { href: '#patient-resources', label: 'Patient Resources' },
    { href: '#post-op', label: 'Post-Op Care' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <>
      {/* Top Bar with Contact Info */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="mailto:Iqbaldental@gmail.com" className="flex items-center space-x-2 hover:text-[#42aacc] transition-colors">
              <Mail className="w-4 h-4" />
              <span>Iqbaldental@gmail.com</span>
            </a>
            <a href="tel:7182910616" className="flex items-center space-x-2 hover:text-[#42aacc] transition-colors">
              <Phone className="w-4 h-4" />
              <span>(718) 291-0616</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-white hover:text-[#42aacc]">
              <Globe className="w-4 h-4 mr-2" />
              EN
            </Button>
            <Button size="sm" className="bg-[#42aacc] hover:bg-[#369bb3] text-white">
              Patient Portal
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        {/* Mobile Header */}
        <div className="lg:hidden bg-[#42aacc] grid grid-cols-4">
          <a href="#home" className="flex flex-col items-center justify-center py-4 text-white hover:bg-[#369bb3] transition-colors">
            <Home className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">HOME</span>
          </a>
          <a href="tel:7182910616" className="flex flex-col items-center justify-center py-4 text-white hover:bg-[#369bb3] transition-colors">
            <Phone className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">PHONE</span>
          </a>
          <a href="#contact" className="flex flex-col items-center justify-center py-4 text-white hover:bg-[#369bb3] transition-colors">
            <Mail className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">CONTACT</span>
          </a>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="flex flex-col items-center justify-center py-4 text-white hover:bg-[#369bb3] transition-colors">
                <Menu className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">MENU</span>
              </button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium hover:text-[#42aacc] transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#virtual-consultation"
                  className="text-gray-700 hover:text-[#42aacc] font-medium transition-colors relative group inline-flex items-center whitespace-nowrap"
                >
                  Virtual Consultation
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#42aacc] transition-all group-hover:w-full"></span>
                </a>
                <Button className="bg-[#42aacc] hover:bg-[#369bb3] text-white whitespace-nowrap">
                  Book Appointment
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center gap-6">
              <div className="relative w-40 h-40">
                <Image src="/logo.png" alt="Practice Logo" fill className="object-contain" />
              </div>

              <nav className="flex items-center gap-6 whitespace-nowrap">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-[#42aacc] font-medium transition-colors relative group inline-flex items-center whitespace-nowrap"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#42aacc] transition-all group-hover:w-full"></span>
                  </a>
                ))}
                <a
                  href="#virtual-consultation"
                  className="text-gray-700 hover:text-[#42aacc] font-medium transition-colors relative group inline-flex items-center whitespace-nowrap"
                >
                  Virtual Consultation
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#42aacc] transition-all group-hover:w-full"></span>
                </a>
                <Button className="bg-[#42aacc] hover:bg-[#369bb3] text-white whitespace-nowrap">
                  Book Appointment
                </Button>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
