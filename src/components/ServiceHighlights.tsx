'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function ServiceHighlights() {
  return (
    <section className="py-20 bg-gray-50 relative">
      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/17182910616"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Priority: <span className="text-[#42aacc]">Your New Smile</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive dental care with state-of-the-art technology and a team of experienced professionals dedicated to your oral health.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Dental Implants */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[#42aacc]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[#42aacc] transition-colors">
                  <Image
                    src="https://ext.same-assets.com/3032384628/2264920642.png"
                    alt="Dental Implants"
                    width={40}
                    height={40}
                    className="group-hover:filter group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#42aacc] transition-colors">
                    DENTAL IMPLANTS
                  </h3>
                  <div className="w-12 h-1 bg-[#42aacc] rounded mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dental implants are a great way to stabilize loose dentures, replace missing teeth, and restore your smile and confidence with permanent solutions.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Permanent tooth replacement
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Natural look and feel
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Long-lasting solution
                </div>
              </div>
              <Button variant="ghost" className="text-[#42aacc] hover:text-white hover:bg-[#42aacc] group p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Crown & Bridges */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[#42aacc]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[#42aacc] transition-colors">
                  <Image
                    src="https://ext.same-assets.com/3032384628/790141742.png"
                    alt="Crown & Bridges"
                    width={40}
                    height={40}
                    className="group-hover:filter group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#42aacc] transition-colors">
                    CROWN & BRIDGES
                  </h3>
                  <div className="w-12 h-1 bg-[#42aacc] rounded mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Bridges are natural-looking tooth replacements which help maintain facial structure, reduce stress on the jaw and fill gaps.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Natural-looking results
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Maintain facial structure
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Reduce jaw stress
                </div>
              </div>
              <Button variant="ghost" className="text-[#42aacc] hover:text-white hover:bg-[#42aacc] group p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Endodontics */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[#42aacc]/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-[#42aacc] transition-colors">
                  <Image
                    src="https://ext.same-assets.com/3032384628/3201562440.png"
                    alt="Endodontics"
                    width={40}
                    height={40}
                    className="group-hover:filter group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#42aacc] transition-colors">
                    ENDODONTICS
                  </h3>
                  <div className="w-12 h-1 bg-[#42aacc] rounded mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                When a tooth has decay into the nerve or the nerve has weakened, root canal therapy may be indicated to save the tooth.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Save natural teeth
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Pain relief treatment
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#42aacc] rounded-full mr-3"></div>
                  Advanced techniques
                </div>
              </div>
              <Button variant="ghost" className="text-[#42aacc] hover:text-white hover:bg-[#42aacc] group p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
