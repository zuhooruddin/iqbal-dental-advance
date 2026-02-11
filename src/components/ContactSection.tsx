'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Star } from 'lucide-react'
import { toast } from 'sonner'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    appointmentType: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success('Message sent successfully! We\'ll get back to you within 24 hours.')
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        appointmentType: ''
      })
    }, 1500)
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#42aacc] mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-[#42aacc] rounded mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to schedule your appointment or have questions about our services?
            Get in touch with our friendly team today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-xl border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                      placeholder="john.doe@email.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                      placeholder="(718) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="appointmentType" className="text-sm font-medium text-gray-700">
                    Appointment Type
                  </Label>
                  <Select value={formData.appointmentType} onValueChange={(value) =>
                    setFormData(prev => ({ ...prev, appointmentType: value }))
                  }>
                    <SelectTrigger className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc]">
                      <SelectValue placeholder="Select appointment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general-checkup">General Checkup</SelectItem>
                      <SelectItem value="dental-implants">Dental Implants</SelectItem>
                      <SelectItem value="teeth-whitening">Teeth Whitening</SelectItem>
                      <SelectItem value="orthodontics">Orthodontics</SelectItem>
                      <SelectItem value="emergency">Emergency Care</SelectItem>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                    placeholder="Brief description of your inquiry"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="mt-1 border-[#42aacc]/30 focus:border-[#42aacc] focus:ring-[#42aacc]"
                    placeholder="Please do not include any sensitive medical related questions/statements. Describe your inquiry or what you'd like to discuss during your appointment."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Please do not include sensitive medical information in this form.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#42aacc] hover:bg-[#369bb3] text-white py-3 text-lg"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Prefer to call? <a href="tel:7182910616" className="text-[#42aacc] hover:underline font-medium">(718) 291-0616</a>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Information */}
            <Card className="shadow-xl border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#42aacc] rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phone</h4>
                      <a href="tel:7182910616" className="text-[#42aacc] hover:underline">
                        (718) 291-0616
                      </a>
                      <p className="text-sm text-gray-600">Fax: (718) 291-0619</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#42aacc] rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <a href="mailto:Iqbaldental@gmail.com" className="text-[#42aacc] hover:underline">
                        Iqbaldental@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#42aacc] rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                      <p className="text-gray-700">160-33 Highland Ave</p>
                      <p className="text-gray-700">Jamaica, NY 11432</p>
                      <Button
                        variant="link"
                        className="text-[#42aacc] hover:underline p-0 h-auto"
                        asChild
                      >
                        <a
                          href="https://www.google.com/maps/place/160-33+Highland+Ave,+Jamaica,+NY+11432/@40.709839,-73.801628,756m/data=!3m1!1e3!4m6!3m5!1s0x89c260e75a3b222d:0x970581d3c238b395!8m2!3d40.7098391!4d-73.801628!16s%2Fg%2F11c1glhxdz?hl=en-US&entry=ttu&g_ep=EgoyMDI1MDgxMC4wIKXMDSoASAFQAw%3D%3D"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Get Directions
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#42aacc] rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Office Hours</h4>
                      <div className="space-y-1 text-sm text-gray-700">
                        <div className="flex justify-between">
                          <span>Monday - Friday:</span>
                          <span>9:00 AM - 7:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Saturday:</span>
                          <span>9:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday:</span>
                          <span>Emergency Only</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Google Maps */}
            <Card className="shadow-xl border-0">
              <CardContent className="p-0">
                <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps?q=160-33+Highland+Ave,+Jamaica,+NY+11432&hl=en&z=16&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                    title="Iqbal Dental Group Location"
                  />

                  {/* Map Overlay with Practice Info */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#42aacc] rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">Iqbal Dental Group</h4>
                        <p className="text-xs text-gray-600 mb-2">160-33 Highland Ave, Jamaica, NY 11432</p>
                        <div className="flex items-center space-x-2 text-xs">
                          <div className="flex items-center">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="font-medium">4.7</span>
                          </div>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">116 reviews</span>
                        </div>
                        <div className="mt-2">
                          <Button
                            size="sm"
                            className="text-xs bg-[#42aacc] hover:bg-[#369bb3] text-white h-6 px-2"
                            asChild
                          >
                            <a
                              href="https://www.google.com/maps/place/160-33+Highland+Ave,+Jamaica,+NY+11432/@40.709839,-73.801628,756m/data=!3m1!1e3!4m6!3m5!1s0x89c260e75a3b222d:0x970581d3c238b395!8m2!3d40.7098391!4d-73.801628!16s%2Fg%2F11c1glhxdz?hl=en-US&entry=ttu&g_ep=EgoyMDI1MDgxMC4wIKXMDSoASAFQAw%3D%3D"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Directions
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact Options */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                className="bg-green-500 hover:bg-green-600 text-white h-16"
                asChild
              >
                <a href="https://wa.me/17182910616" target="_blank" rel="noopener noreferrer">
                  <div className="text-center">
                    <div className="text-lg font-bold">WhatsApp</div>
                    <div className="text-xs">Quick Message</div>
                  </div>
                </a>
              </Button>

              <Button
                className="bg-blue-500 hover:bg-blue-600 text-white h-16"
                asChild
              >
                <a href="tel:7182910616">
                  <div className="text-center">
                    <div className="text-lg font-bold">Call Now</div>
                    <div className="text-xs">(718) 291-0616</div>
                  </div>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
