'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar, Clock, Phone, MapPin, Star, CheckCircle } from 'lucide-react'

export default function AppointmentCTA() {
  const [selectedTime, setSelectedTime] = useState('')
  const [isBooked, setIsBooked] = useState(false)

  const availableTimes = [
    '9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM', '3:30 PM', '5:00 PM'
  ]

  const handleBooking = () => {
    setIsBooked(true)
    setTimeout(() => setIsBooked(false), 3000)
  }

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></svg>')`
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Need A Dentist?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Book An Appointment Now
          </p>

          {/* Quick Booking Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-[#42aacc] hover:bg-[#369bb3] text-white px-8 py-4 text-lg">
                  <Calendar className="w-6 h-6 mr-3" />
                  Book An Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-2xl text-center text-[#42aacc]">
                    Schedule Your Visit
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6 p-4">
                  {!isBooked ? (
                    <>
                      <div className="text-center space-y-4">
                        <div className="bg-[#42aacc]/10 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-900 mb-2">Quick Booking</h3>
                          <p className="text-sm text-gray-600">Select your preferred appointment time</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {availableTimes.map((time) => (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "outline"}
                              onClick={() => setSelectedTime(time)}
                              className={selectedTime === time ? "bg-[#42aacc] text-white" : ""}
                            >
                              {time}
                            </Button>
                          ))}
                        </div>

                        <Button
                          onClick={handleBooking}
                          disabled={!selectedTime}
                          className="w-full bg-[#42aacc] hover:bg-[#369bb3] text-white"
                        >
                          Confirm Appointment for {selectedTime}
                        </Button>

                        <div className="text-xs text-gray-500 space-y-1">
                          <p>• Free consultation for new patients</p>
                          <p>• Insurance verification included</p>
                          <p>• Easy rescheduling available</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center space-y-4">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                      <h3 className="text-xl font-bold text-gray-900">Appointment Booked!</h3>
                      <p className="text-gray-600">
                        Your appointment for {selectedTime} has been scheduled.
                        You'll receive a confirmation email shortly.
                      </p>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-sm text-green-700">
                          <strong>Next Steps:</strong> Our team will call you within 1 hour to confirm details and answer any questions.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            <Button
              size="lg"
              variant="outline"
              className="border-[#42aacc] text-[#42aacc] hover:bg-[#42aacc] hover:text-white px-8 py-4 text-lg"
              asChild
            >
              <a href="tel:7182910616">
                <Phone className="w-6 h-6 mr-3" />
                Call (718) 291-0616
              </a>
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <Clock className="w-12 h-12 text-[#42aacc] mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Same Day Appointments</h3>
              <p className="text-white/80">
                Emergency dental care available. We'll fit you in as soon as possible for urgent dental needs.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <Star className="w-12 h-12 text-[#42aacc] mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">5-Star Rated Care</h3>
              <p className="text-white/80">
                Join hundreds of satisfied patients who trust us with their dental health and beautiful smiles.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <MapPin className="w-12 h-12 text-[#42aacc] mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Convenient Location</h3>
              <p className="text-white/80">
                Easy to reach location in Jamaica, NY with ample parking and public transportation access.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Office Hours & Contact Info */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 text-[#42aacc]">Office Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-medium">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-medium">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-medium">Emergency Only</span>
                </div>
                <div className="mt-4 p-3 bg-[#42aacc]/20 rounded-lg">
                  <p className="text-sm text-[#42aacc] font-medium">
                    📞 24/7 Emergency Line Available
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 text-[#42aacc]">Why Choose Us?</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span>15+ Years of Experience</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span>Latest Dental Technology</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span>Most Insurance Plans Accepted</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span>Flexible Payment Options</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span>Multilingual Staff</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
