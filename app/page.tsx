"use client";

import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Wrench,
  Refrigerator,
  Zap,
  Wind,
  ChevronRight,
  CheckCircle,
  Award,
  Users,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ApplianceRepairLanding() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    appliance: "",
    issue: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Fast & Reliable
                <span className="block text-yellow-400">Appliance Repair</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Get your appliances fixed today by certified local technicians.
                Same-day service available for most repairs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: (877) 881-6974
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg"
                >
                  Get Free Quote
                </Button>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-400" />
                  Licensed & Insured
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-400" />
                  Quickly Service
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-400" />
                  90-Day Warranty
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-gray-800 text-2xl">
                  Get Your Free Estimate
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll contact you within 15
                  minutes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <select
                    name="appliance"
                    value={formData.appliance}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Select Appliance Type</option>
                    <option value="refrigerator">Refrigerator</option>
                    <option value="washer">Washing Machine</option>
                    <option value="dryer">Dryer</option>
                    <option value="dishwasher">Dishwasher</option>
                    <option value="oven">Oven/Stove</option>
                    <option value="microwave">Microwave</option>
                    <option value="other">Other</option>
                  </select>
                  <Textarea
                    name="issue"
                    placeholder="Describe the issue"
                    value={formData.issue}
                    onChange={handleInputChange}
                    rows={3}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-green-500 hover:bg-green-600 text-lg py-3"
                  >
                    Get Free Estimate
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              We Repair All Major Appliances
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our certified technicians service all major appliance brands with
              same-day availability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Refrigerator,
                name: "Refrigerators",
                desc: "All brands & models",
              },
              { icon: Wind, name: "HVAC Systems", desc: "AC & heating repair" },
              {
                icon: Zap,
                name: "Washers & Dryers",
                desc: "Front & top loading",
              },
              {
                icon: Wrench,
                name: "Dishwashers",
                desc: "Built-in & portable",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <service.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                Why Choose Our Repair Service?
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Award, text: "Licensed & certified technicians" },
                  { icon: Clock, text: "Same-day service available" },
                  { icon: CheckCircle, text: "90-day warranty on all repairs" },
                  { icon: Users, text: "Over 10,000 satisfied customers" },
                  { icon: Phone, text: "24/7 emergency service" },
                  { icon: MapPin, text: "Serving your local area" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <feature.icon className="w-6 h-6 text-green-500 mr-3" />
                    <span className="text-lg text-gray-700">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">
                Emergency Service Available
              </h3>
              <p className="text-blue-100 mb-6">
                Appliance broken? Don't wait! Our emergency repair service is
                available 24/7 to get your essential appliances working again.
              </p>
              <Button className="bg-green-500 hover:bg-green-600 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call Emergency Line
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12">
            What Our Customers Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                review:
                  "Quick response and professional service. My refrigerator was fixed the same day I called!",
                rating: 5,
              },
              {
                name: "Mike Chen",
                review:
                  "Fair pricing and excellent work. The technician explained everything clearly.",
                rating: 5,
              },
              {
                name: "Lisa Rodriguez",
                review:
                  "Reliable service with a warranty. Highly recommend for appliance repairs.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                  <p className="font-semibold text-gray-800">
                    - {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Don't Let Broken Appliances Ruin Your Day
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get fast, professional appliance repair service from local certified
            technicians. Call now for same-day service!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-xl"
            >
              <Phone className="w-5 h-5 mr-2" />
              (877) 881-6974
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-xl"
            >
              Schedule Online
            </Button>
          </div>
        </div>
      </section>

      {/* Footer with Disclaimer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Appliance Repair</h3>
              <p className="text-gray-300 mb-4">
                Professional appliance repair services for your home and
                business.
              </p>
              <div className="flex items-center mb-2">
                <Phone className="w-4 h-4 mr-2" />
                <span>(877) 881-6974</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Serving Your Local Area</span>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Refrigerator Repair</li>
                <li>Washer & Dryer Repair</li>
                <li>Dishwasher Repair</li>
                <li>HVAC Service</li>
                <li>Emergency Repairs</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Hours</h4>
              <div className="text-gray-300 space-y-1">
                <p>Monday - Friday: 7am - 8pm</p>
                <p>Saturday: 8am - 6pm</p>
                <p>Sunday: 9am - 5pm</p>
                <p className="text-yellow-400 font-semibold">
                  24/7 Emergency Service
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-600 pt-8">
            <div className="bg-yellow-50 text-gray-800 p-4 rounded-lg mb-4">
              <p className="text-sm font-semibold mb-2">
                Important Disclaimer:
              </p>
              <p className="text-xs leading-relaxed">
                This site is a free service to assist homeowners in connecting
                with local service contractors. All contractors are independent
                and this site does not warrant or guarantee any work performed.
                It is the responsibility of the homeowner to verify that the
                hired contractor furnishes the necessary license and insurance
                required for the work being performed. All persons depicted in a
                photo or video are actors or models and not contractors listed
                on this site.
              </p>
            </div>
            <p className="text-center text-gray-300">
              © 2024 Quick Appliance Repair. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
