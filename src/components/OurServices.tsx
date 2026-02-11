'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calculator, ArrowRight, Clock, DollarSign, Check } from 'lucide-react'
import Image from 'next/image'

export default function OurServices() {
  const [selectedService, setSelectedService] = useState('')
  const [estimatedCost, setEstimatedCost] = useState(0)

  const services = [
    {
      id: 'dental-implants',
      title: 'Dental Implants',
      description: 'Dental implants are a great way to stabilize loose dentures, replace missing teeth, and restore your smile and confidence.',
      icon: 'https://ext.same-assets.com/3032384628/2264920642.png',
      features: ['Permanent solution', 'Natural look and feel', 'Preserve jawbone', 'Long-lasting'],
      duration: '2-6 months',
      priceRange: '$3,000 - $6,000'
    },
    {
      id: 'orthodontics',
      title: 'Orthodontics Treatment',
      description: 'At Iqbal Dental Group, we offer a wide array of orthodontic treatment for children and adults.',
      icon: 'https://ext.same-assets.com/3032384628/790141742.png',
      features: ['Braces & Invisalign', 'All ages treatment', 'Custom treatment plans', 'Regular monitoring'],
      duration: '12-24 months',
      priceRange: '$3,000 - $8,000'
    },
    {
      id: 'endodontics',
      title: 'Endodontics',
      description: 'When a tooth has decay into the nerve or the nerve has weakened, root canal therapy may be indicated to save the tooth.',
      icon: 'https://ext.same-assets.com/3032384628/3201562440.png',
      features: ['Root canal therapy', 'Pain relief', 'Save natural teeth', 'Advanced techniques'],
      duration: '1-3 visits',
      priceRange: '$800 - $1,500'
    },
    {
      id: 'crown-bridges',
      title: 'Crown and Bridges',
      description: 'Bridges are natural-looking tooth replacements which help maintain facial structure, reduce stress on the jaw.',
      icon: 'https://ext.same-assets.com/3032384628/790141742.png',
      features: ['Natural appearance', 'Maintain structure', 'Durable materials', 'Custom fit'],
      duration: '2-3 weeks',
      priceRange: '$800 - $3,000'
    },
    {
      id: 'teeth-whitening',
      title: 'Teeth Whitening',
      description: 'We perform professional teeth whitening using the Rembrandt whitening system to get your teeth their very brightest.',
      icon: 'https://ext.same-assets.com/3032384628/3201562440.png',
      features: ['Professional grade', 'Quick results', 'Safe procedure', 'Long-lasting'],
      duration: '1-2 hours',
      priceRange: '$300 - $800'
    },
    {
      id: 'oral-surgery',
      title: 'Oral Surgery and Extractions',
      description: 'At our office, we take great care to provide excellent care during and after oral surgery.',
      icon: 'https://ext.same-assets.com/3032384628/2264920642.png',
      features: ['Gentle extractions', 'Wisdom teeth removal', 'Post-op care', 'Pain management'],
      duration: '30 min - 2 hours',
      priceRange: '$200 - $800'
    }
  ]

  const calculateCost = (serviceId: string) => {
    const costRanges = {
      'dental-implants': 4500,
      'orthodontics': 5500,
      'endodontics': 1200,
      'crown-bridges': 1900,
      'teeth-whitening': 550,
      'oral-surgery': 500
    }
    setEstimatedCost(costRanges[serviceId as keyof typeof costRanges] || 0)
  }

  return (
    <section id="services" className="py-20 bg-[#42aacc] text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-white rounded mx-auto mb-6"></div>
          <p className="text-xl text-white/90 font-medium">
            Comprehensive General/Cosmetic Treatment
          </p>
          <p className="text-white/80 max-w-3xl mx-auto mt-4">
            We offer a complete range of dental services to meet all your oral health needs, from routine cleanings to complex procedures, all in one convenient location.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300 group">
              <CardContent className="p-6">
                {/* Service Icon */}
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={40}
                      height={40}
                      className="filter brightness-0 invert group-hover:filter-none group-hover:brightness-100 group-hover:invert-0 transition-all"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                    <div className="w-12 h-1 bg-white rounded"></div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/90 mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <Check className="w-4 h-4 mr-2 text-green-300" />
                      <span className="text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Service Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-white/60" />
                      <span className="text-white/80">Duration:</span>
                    </div>
                    <span className="text-white font-medium">{service.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-white/60" />
                      <span className="text-white/80">Price Range:</span>
                    </div>
                    <span className="text-white font-medium">{service.priceRange}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button className="w-full bg-white text-[#42aacc] hover:bg-gray-100">
                    Book Consultation
                  </Button>
                  <Button variant="ghost" className="w-full text-white hover:bg-white/10 p-0">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Treatment Cost Calculator */}
        <div className="mt-16">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Treatment Cost Calculator</h3>
                <p className="text-white/80">Get an estimate for your dental treatment</p>
              </div>

              <div className="max-w-md mx-auto">
                <Select value={selectedService} onValueChange={(value) => {
                  setSelectedService(value)
                  calculateCost(value)
                }}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {estimatedCost > 0 && (
                  <div className="mt-6 text-center">
                    <div className="bg-white/20 rounded-lg p-4">
                      <p className="text-white/80 mb-2">Estimated Cost:</p>
                      <p className="text-3xl font-bold text-white">${estimatedCost.toLocaleString()}</p>
                      <p className="text-white/60 text-sm mt-2">
                        *Final cost may vary based on individual needs and insurance coverage
                      </p>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="mt-4 bg-white text-[#42aacc] hover:bg-gray-100">
                          <Calculator className="w-4 h-4 mr-2" />
                          Get Detailed Quote
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-white">
                        <DialogHeader>
                          <DialogTitle className="text-[#42aacc]">Request Detailed Treatment Quote</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 text-gray-900">
                          <p>To provide you with an accurate treatment cost estimate, please schedule a consultation with our team.</p>
                          <div className="space-y-2">
                            <h4 className="font-semibold">Your quote will include:</h4>
                            <ul className="space-y-1 text-sm text-gray-600">
                              <li>• Comprehensive examination</li>
                              <li>• Detailed treatment plan</li>
                              <li>• Insurance benefits verification</li>
                              <li>• Payment plan options</li>
                            </ul>
                          </div>
                          <Button className="w-full bg-[#42aacc] hover:bg-[#369bb3] text-white">
                            Schedule Free Consultation
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
