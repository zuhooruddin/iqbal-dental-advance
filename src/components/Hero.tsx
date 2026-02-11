'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, Calendar, Clock, Star } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-b from-[#42aacc] to-[#369bb3] text-white overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
       
      />

      {/* Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
        {/* Main Hero Content */}
        <div className="text-center mb-16">

          <p className="text-lg md:text-xl mb-4 opacity-90">OUR PRIORITY</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            YOUR <span className="font-black">NEW SMILE</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-white text-[#42aacc] hover:bg-gray-100 font-semibold px-8 py-3">
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button size="lg" variant="outline" className="border-white text-[#42aacc] hover:bg-white hover:text-[#42aacc] font-semibold px-8 py-3">
              <Clock className="w-5 h-5 mr-2" />
              Virtual Consultation
            </Button>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-black/20 backdrop-blur-sm border-white/20 text-white hover:bg-black/30 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                  <Image
                    src="https://ext.same-assets.com/3032384628/2264920642.png"
                    alt="Dental Implants"
                    width={32}
                    height={32}
                    className="filter brightness-0 invert"
                  />
                </div>
                <h3 className="text-xl font-bold">DENTAL IMPLANTS</h3>
              </div>
              <p className="text-white/90 mb-4">
                Dental implants are a great way to stabilize loose dentures, replace missing teeth, and restore your smile and confidence.
              </p>
              <Button variant="ghost" className="text-white hover:text-[#42aacc] hover:bg-white/10 p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-black/20 backdrop-blur-sm border-white/20 text-white hover:bg-black/30 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                  <Image
                    src="https://ext.same-assets.com/3032384628/790141742.png"
                    alt="Crown & Bridges"
                    width={32}
                    height={32}
                    className="filter brightness-0 invert"
                  />
                </div>
                <h3 className="text-xl font-bold">CROWN & BRIDGES</h3>
              </div>
              <p className="text-white/90 mb-4">
                Bridges are natural-looking tooth replacements which help maintain facial structure, reduce stress on the jaw.
              </p>
              <Button variant="ghost" className="text-white hover:text-[#42aacc] hover:bg-white/10 p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-black/20 backdrop-blur-sm border-white/20 text-white hover:bg-black/30 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                  <Image
                    src="https://ext.same-assets.com/3032384628/3201562440.png"
                    alt="Endodontics"
                    width={32}
                    height={32}
                    className="filter brightness-0 invert"
                  />
                </div>
                <h3 className="text-xl font-bold">ENDODONTICS</h3>
              </div>
              <p className="text-white/90 mb-4">
                When a tooth has decay into the nerve or the nerve has weakened, root canal therapy may be indicated to save the tooth.
              </p>
              <Button variant="ghost" className="text-white hover:text-[#42aacc] hover:bg-white/10 p-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">15+</div>
            <div className="text-white/80">Years Experience</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">5000+</div>
            <div className="text-white/80">Happy Patients</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center justify-center mb-2">
              <span className="text-3xl font-bold">4.7</span>
              <Star className="w-6 h-6 ml-1 fill-yellow-400 text-yellow-400" />
            </div>
            <div className="text-white/80">Google Rating</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-white/80">Emergency Care</div>
          </div>
        </div>
      </div>
    </section>
  )
}
