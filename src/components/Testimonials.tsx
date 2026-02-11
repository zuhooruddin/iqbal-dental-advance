'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Star, Quote, ThumbsUp, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import Image from 'next/image'

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Usman Ghafoor',
      platform: 'Google',
      rating: 5,
      date: '2 weeks ago',
      text: 'A great Dr, nice humble personality, very reasonable price offered for the whole process. Love em',
      avatar: 'UG',
      verified: true,
      helpful: 12
    },
    {
      id: 2,
      name: 'Agent47 Khan',
      platform: 'Google',
      rating: 5,
      date: '1 month ago',
      text: 'Dr Mamoon is very nice and caring. Staff is very professional. I would highly recommend Dr Iqbal to my friends and family. Look no where else, this is the Dentist to go.',
      avatar: 'AK',
      verified: true,
      helpful: 8
    },
    {
      id: 3,
      name: 'Maroosh Amin',
      platform: 'Google',
      rating: 5,
      date: '3 weeks ago',
      text: 'So polite and friendly staff. Doctor Mamoun is so humble and keenly listen to the patients problem. Excellent services highly recommended.',
      avatar: 'MA',
      verified: true,
      helpful: 15
    },
    {
      id: 4,
      name: 'Juveria Cheema',
      platform: 'Google',
      rating: 5,
      date: '2 months ago',
      text: 'Doctor saw me at the last moment on a Saturday for a broken front tooth. Fixed it wonderfully and felt no pain. Glad he helped me out in an emergency and also worked with my insurance.',
      avatar: 'JC',
      verified: true,
      helpful: 10
    },
    {
      id: 5,
      name: 'AbdulRashid Khalid',
      platform: 'Google',
      rating: 5,
      date: '1 month ago',
      text: 'Doctor Mamoon is an excellent dentist who does amazing work and treats his patients very well. His staff is polite and his hygienist Mike did an excellent job. Nice clean office.',
      avatar: 'AK',
      verified: true,
      helpful: 6
    },
    {
      id: 6,
      name: 'Abdul Khaliq',
      platform: 'Google',
      rating: 5,
      date: '3 weeks ago',
      text: 'Very nice service most able doctor very nice mind blowing service thanks a lot from mr doctor and all staff',
      avatar: 'AK',
      verified: true,
      helpful: 9
    }
  ]

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#42aacc] mb-4">
            Testimonials
          </h2>
          <div className="w-24 h-1 bg-[#42aacc] rounded mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 font-medium mb-4">
            What People Say About Us
          </p>

          {/* Google Rating Summary */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Image
              src="https://ext.same-assets.com/3032384628/1530599018.png"
              alt="Google"
              width={40}
              height={40}
            />
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-3xl font-bold text-[#42aacc]">4.7</span>
            </div>
            <div className="text-gray-600">
              <p className="font-semibold">Based on 150+ reviews</p>
              <p className="text-sm">Verified Google Reviews</p>
            </div>
          </div>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative mb-12">
          <Card className="max-w-4xl mx-auto shadow-xl border-0">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                {/* Quote Icon */}
                <Quote className="w-12 h-12 text-[#42aacc] mx-auto mb-6" />

                {/* Testimonial Text */}
                <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                {/* Rating Stars */}
                <div className="flex items-center justify-center mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400 mr-1" />
                  ))}
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-center space-x-4">
                  <Avatar className="w-16 h-16 border-4 border-[#42aacc]">
                    <AvatarFallback className="bg-[#42aacc] text-white font-bold text-lg">
                      {testimonials[currentTestimonial].avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-gray-900">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{testimonials[currentTestimonial].platform} Review</span>
                      <span>•</span>
                      <span>{testimonials[currentTestimonial].date}</span>
                      {testimonials[currentTestimonial].verified && (
                        <>
                          <span>•</span>
                          <span className="text-green-600 font-medium">Verified</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Helpful Count */}
                <div className="flex items-center justify-center mt-4 space-x-2">
                  <ThumbsUp className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {testimonials[currentTestimonial].helpful} people found this helpful
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            onClick={prevTestimonial}
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full border-[#42aacc] text-[#42aacc] hover:bg-[#42aacc] hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            onClick={nextTestimonial}
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full border-[#42aacc] text-[#42aacc] hover:bg-[#42aacc] hover:text-white"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Testimonial Dots */}
        <div className="flex justify-center space-x-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentTestimonial
                  ? 'bg-[#42aacc] w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* All Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback className="bg-[#42aacc] text-white font-bold">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {testimonial.text}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    {testimonial.helpful} helpful
                  </span>
                  <span>{testimonial.platform}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-[#42aacc] to-[#369bb3] text-white border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Join Our Happy Patients</h3>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Experience the exceptional dental care that our patients are raving about. Schedule your appointment today and see why we have such amazing reviews.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-[#42aacc] hover:bg-gray-100">
                  Book Your Appointment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-[#42aacc] hover:bg-white hover:text-[#42aacc]"
                  asChild
                >
                  <a href="https://www.google.com/search?q=dr+iqbal+dds" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-5 h-5 mr-2" />
                    View All Google Reviews
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
