'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, Award, Calendar, Phone } from 'lucide-react'
import Image from 'next/image'

export default function MeetOurDentists() {
  const doctors = [
    {
      id: 1,
      name: 'DR. MOHAMMAD IQBAL',
      credentials: 'B.D.S, DDS',
      image: '/uploads/Dr_Muhammad_Iqbal.png',
      experience: '15+ Years',
      specialties: ['General Dentistry', 'Oral Surgery', 'Implantology'],
      languages: ['English', 'Urdu', 'Hindi'],
      rating: 4.9,
      reviews: 150,
      about: 'Dr. Mohammad Iqbal is a highly experienced dentist specializing in comprehensive dental care with a focus on patient comfort and advanced techniques.'
    },
    {
      id: 2,
      name: 'DR. MAMOON IQBAL',
      credentials: 'BA, DDS',
      image: '/uploads/Dr_Mamoon_Iqbal.png',
      experience: '12+ Years',
      specialties: ['Cosmetic Dentistry', 'Orthodontics', 'Preventive Care'],
      languages: ['English', 'Urdu', 'Arabic'],
      rating: 4.8,
      reviews: 125,
      about: 'Dr. Mamoon Iqbal brings expertise in modern dental techniques with a gentle approach, ensuring the best possible outcomes for all patients.'
    },
    {
      id: 3,
      name: 'MICHAEL VILLA',
      credentials: 'R.D.H.',
      image: 'https://ext.same-assets.com/3032384628/1214679663.jpeg',
      experience: '8+ Years',
      specialties: ['Dental Hygiene', 'Periodontal Care', 'Patient Education'],
      languages: ['English', 'Spanish'],
      rating: 4.7,
      reviews: 95,
      about: 'Michael Villa is a dedicated dental hygienist committed to preventive care and helping patients maintain optimal oral health.'
    }
  ]

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#42aacc] mb-4">
            Meet Our Dentists
          </h2>
          <div className="w-24 h-1 bg-[#42aacc] rounded mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 font-medium">
            Highly Professional Staff
          </p>
          <p className="text-gray-500 max-w-3xl mx-auto mt-4">
            Our team of experienced dental professionals is dedicated to providing exceptional care using the latest techniques and technology in a comfortable, welcoming environment.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                {/* Doctor Image */}
                <div className="relative overflow-hidden">
                  <div className="w-full h-80 relative">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Professional overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Floating Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{doctor.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="p-6">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">
                      {doctor.name}
                    </h3>
                    <p className="text-[#42aacc] font-semibold text-sm mb-3">
                      {doctor.credentials}
                    </p>
                    <div className="flex items-center justify-center space-x-2 text-xs text-gray-500 mb-3">
                      <Award className="w-3 h-3 text-gray-400" />
                      <span>{doctor.experience}</span>
                      <span className="text-gray-300">•</span>
                      <span>{doctor.reviews} Reviews</span>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-1">
                      {doctor.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-[#42aacc]/10 text-[#42aacc] hover:bg-[#42aacc] hover:text-white">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Languages:</p>
                    <p className="text-sm text-gray-600">{doctor.languages.join(', ')}</p>
                  </div>

                  {/* About */}
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    {doctor.about}
                  </p>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button className="w-full bg-[#42aacc] hover:bg-[#369bb3] text-white">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book with {doctor.name.split(' ')[1]}
                    </Button>
                    <Button variant="outline" className="w-full border-[#42aacc] text-[#42aacc] hover:bg-[#42aacc] hover:text-white">
                      Learn More
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#42aacc] to-[#369bb3] text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Meet Our Team?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Schedule a consultation with our experienced dental professionals and discover how we can help you achieve your perfect smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#42aacc] hover:bg-gray-100">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-[#42aacc]  hover:bg-white hover:text-[#42aacc]">
                <Phone className="w-5 h-5 mr-2" />
                Call (718) 291-0616
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
