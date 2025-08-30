import React, { useState } from "react";
import { ContactSubmission } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    restaurant_name: "",
    location: "",
    num_locations: "",
    preferred_plan: "",
    start_date: "",
    message: "",
    form_type: "contact"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Get plan from URL params if provided
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    if (plan) {
      setFormData(prev => ({ ...prev, preferred_plan: plan }));
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await ContactSubmission.create(formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    }

    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Thanks for Your Interest!
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              We've received your request and will get back to you within 24 hours with a custom content strategy for your restaurant.
            </p>
            <Button
              onClick={() => window.location.href = '/'}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Return Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Let's Grow Your Restaurant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to turn hungry scrollers into paying guests? Get your free content strategy consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Get Your Free Content Plan
              </CardTitle>
              <p className="text-gray-600">
                Tell us about your restaurant and we'll create a custom social media strategy
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="restaurant_name">Restaurant Name</Label>
                    <Input
                      id="restaurant_name"
                      value={formData.restaurant_name}
                      onChange={(e) => handleInputChange('restaurant_name', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">City/Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="num_locations">Number of Locations</Label>
                    <Select 
                      value={formData.num_locations} 
                      onValueChange={(value) => handleInputChange('num_locations', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Location</SelectItem>
                        <SelectItem value="2-3">2-3 Locations</SelectItem>
                        <SelectItem value="4-10">4-10 Locations</SelectItem>
                        <SelectItem value="10+">10+ Locations</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="preferred_plan">Preferred Plan</Label>
                    <Select 
                      value={formData.preferred_plan} 
                      onValueChange={(value) => handleInputChange('preferred_plan', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a plan..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic ($750/month)</SelectItem>
                        <SelectItem value="growth">Growth ($1,000/month)</SelectItem>
                        <SelectItem value="pro">Pro ($1,500/month)</SelectItem>
                        <SelectItem value="custom">Custom Solution</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="start_date">Ideal Start Date</Label>
                    <Input
                      id="start_date"
                      value={formData.start_date}
                      onChange={(e) => handleInputChange('start_date', e.target.value)}
                      placeholder="e.g., Next month"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Tell us about your goals</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="What are your biggest challenges with social media? What would success look like for your restaurant?"
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Get My Free Strategy'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  We'll respond within 24 hours with your custom content strategy
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Quick Options */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Prefer to Talk Directly?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-red-500" />
                  <div>
                    <div className="font-medium">Email us</div>
                    <a href="mailto:hello@clickbite.media" className="text-red-500 hover:text-red-600">
                      hello@clickbite.media
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-red-500" />
                  <div>
                    <div className="font-medium">Call us</div>
                    <a href="tel:+1234567890" className="text-red-500 hover:text-red-600">
                      (123) 456-7890
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-red-500" />
                  <div>
                    <div className="font-medium">Business Hours</div>
                    <div className="text-gray-600">Mon-Fri: 9 AM - 6 PM EST</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What to Expect */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">
                  What Happens Next?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <div className="font-medium">Strategy Call</div>
                      <div className="text-gray-600 text-sm">We'll analyze your current social presence and discuss your goals</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <div className="font-medium">Custom Proposal</div>
                      <div className="text-gray-600 text-sm">Receive a tailored content strategy and pricing for your restaurant</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <div className="font-medium">Quick Start</div>
                      <div className="text-gray-600 text-sm">If it's a good fit, we can start creating content within a week</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Service Areas */}
            <Alert>
              <MapPin className="h-4 w-4" />
              <AlertDescription>
                <strong>Service Areas:</strong> We currently serve restaurants nationwide with our video production services. Travel fees may apply for locations outside major metropolitan areas.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  );
}