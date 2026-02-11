'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  Award,
  Heart
} from 'lucide-react'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const services = [
    'Dental Implants',
    'Orthodontic Treatment',
    'Endodontics',
    'Crown and Bridges',
    'Teeth Whitening',
    'Hygiene and Periodontal Treatment',
    'Oral Surgery and Extractions'
  ]

  const patientResources = [
    'Technology',
    'Office Forms',
    'Insurance List',
    'Office Hours',
    'Languages',
    'Patient Portal'
  ]

  const postOpCare = [
    'Crowns & Bridges',
    'Root Canal',
    'Dentures',
    'Perio / Deep Cleaning',
    'Extraction / Implant'
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Subscription */}
      <div className="bg-[#42aacc] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Updated with Dental Health Tips
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for oral health tips, practice updates, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-[#42aacc] hover:bg-gray-100 px-8">
                Subscribe
              </Button>
            </div>
            <p className="text-white/70 text-xs mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Practice Information */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#42aacc] rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">ID</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#42aacc]">Iqbal Dental Group</h3>
                  <div className="w-16 h-0.5 bg-[#42aacc] rounded mt-1"></div>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Providing exceptional dental care with state-of-the-art technology and a compassionate approach for over 15 years in Jamaica, NY.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[#42aacc]" />
                  <div>
                    <p className="text-white">160-33 Highland Ave</p>
                    <p className="text-gray-400">Jamaica, NY 11432</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#42aacc]" />
                  <div>
                    <a href="tel:7182910616" className="text-white hover:text-[#42aacc] transition-colors">
                      (718) 291-0616
                    </a>
                    <p className="text-gray-400 text-sm">Fax: (718) 291-0619</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#42aacc]" />
                  <a href="mailto:Iqbaldental@gmail.com" className="text-white hover:text-[#42aacc] transition-colors">
                    Iqbaldental@gmail.com
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-[#42aacc]" />
                  <div>
                    <p className="text-white">Mon-Fri: 9AM-7PM</p>
                    <p className="text-gray-400 text-sm">Sat: 9AM-5PM</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-6">
                <h4 className="text-white font-semibold mb-3">Follow Us</h4>
                <div className="flex space-x-3">
                  <Button size="icon" variant="outline" className="border-gray-600 text-gray-400 hover:text-[#42aacc] hover:border-[#42aacc]">
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline" className="border-gray-600 text-gray-400 hover:text-[#42aacc] hover:border-[#42aacc]">
                    <Instagram className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline" className="border-gray-600 text-gray-400 hover:text-[#42aacc] hover:border-[#42aacc]">
                    <Twitter className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline" className="border-gray-600 text-gray-400 hover:text-[#42aacc] hover:border-[#42aacc]">
                    <Youtube className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href={`#services`}
                      className="text-gray-300 hover:text-[#42aacc] transition-colors block"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Patient Resources */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Patient Resources</h3>
              <ul className="space-y-3 mb-6">
                {patientResources.map((resource) => (
                  <li key={resource}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-[#42aacc] transition-colors block"
                    >
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>

              <h4 className="text-lg font-bold text-white mb-4">Post-Op Care</h4>
              <ul className="space-y-2">
                {postOpCare.map((care) => (
                  <li key={care}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-[#42aacc] transition-colors block text-sm"
                    >
                      {care}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practice Highlights */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Why Choose Us</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Award className="w-5 h-5 text-[#42aacc] mt-1" />
                  <div>
                    <h4 className="text-white font-medium">15+ Years Experience</h4>
                    <p className="text-gray-400 text-sm">Trusted dental care since 2008</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-[#42aacc] mt-1" />
                  <div>
                    <h4 className="text-white font-medium">Advanced Technology</h4>
                    <p className="text-gray-400 text-sm">State-of-the-art equipment</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-[#42aacc] mt-1" />
                  <div>
                    <h4 className="text-white font-medium">Compassionate Care</h4>
                    <p className="text-gray-400 text-sm">Patient comfort is our priority</p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-900/30 border border-red-700/50 rounded-lg p-4">
                <h4 className="text-red-300 font-bold mb-2">Dental Emergency?</h4>
                <p className="text-red-200 text-sm mb-3">
                  24/7 emergency line available for urgent dental care.
                </p>
                <Button
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white w-full"
                  asChild
                >
                  <a href="tel:7182910616">
                    Call Emergency Line
                  </a>
                </Button>
              </div>

              {/* Languages */}
              <div className="mt-6">
                <h4 className="text-white font-semibold mb-3">Languages Spoken</h4>
                <div className="flex flex-wrap gap-2">
                  {['English', 'Urdu', 'Hindi', 'Arabic', 'Spanish'].map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 bg-[#42aacc]/20 text-[#42aacc] rounded-full text-xs"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom Footer */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Dr. Iqbal DDS. All Rights Reserved
              </p>
              <div className="flex flex-wrap justify-center md:justify-start space-x-4 mt-2 text-xs">
                <a href="#" className="text-gray-500 hover:text-[#42aacc] transition-colors">
                  Privacy Policy
                </a>
                <span className="text-gray-600">|</span>
                <a href="#" className="text-gray-500 hover:text-[#42aacc] transition-colors">
                  Terms of Use
                </a>
                <span className="text-gray-600">|</span>
                <a href="#" className="text-gray-500 hover:text-[#42aacc] transition-colors">
                  Site Map
                </a>
                <span className="text-gray-600">|</span>
                <a href="#" className="text-gray-500 hover:text-[#42aacc] transition-colors">
                  Accessibility
                </a>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-500 text-sm">
                Website and Digital Marketing by{' '}
                <a
                  href="https://www.thenovabloom.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#42aacc] hover:underline font-medium"
                >
                  Nova Bloom
                </a>
              </p>
              <p className="text-gray-600 text-xs mt-1">
                Enhanced with advanced features for better patient experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
