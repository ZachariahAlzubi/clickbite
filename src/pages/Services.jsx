
import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Camera, Edit3, Share2, TrendingUp, Users, Zap, CheckCircle, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FeatureGrid from "../components/ui/feature-grid";

export default function ServicesPage() {
  const navigate = useNavigate();

  const coreServices = [
    {
      icon: Camera,
      title: "Professional Video Production",
      description: "Cinematic food videography that showcases your dishes in their best light. We handle all equipment, lighting, and directing for a seamless shoot experience."
    },
    {
      icon: Edit3,
      title: "Viral-Ready Editing",
      description: "Expert post-production with trending audio, engaging captions, smooth transitions, and platform-specific optimization that follows current best practices."
    },
    {
      icon: Share2,
      title: "Multi-Platform Publishing",
      description: "Strategic content distribution across TikTok, Instagram Reels, Facebook, and YouTube Shorts with optimized posting schedules and hashtag research."
    }
  ];

  const editingDetails = [
    "Trending audio integration and sync",
    "Eye-catching captions and text overlays",
    "Color grading for appetizing visuals",
    "Dynamic cuts and transitions",
    "Hook optimization for maximum retention",
    "Platform-specific aspect ratios",
    "Branded intro/outro animations",
    "Sound design and audio enhancement"
  ];

  const distributionFeatures = [
    "Optimal posting time analysis",
    "Strategic hashtag research",
    "Platform-specific formatting",
    "Content calendar planning",
    "Cross-platform repurposing",
    "Performance tracking setup",
    "Community management basics",
    "Trend monitoring and adaptation"
  ];

  const adServices = [
    "Campaign setup and configuration",
    "Audience research and targeting",
    "Creative A/B testing",
    "Budget optimization",
    "Performance monitoring",
    "Monthly reporting and insights",
    "Landing page recommendations",
    "Conversion tracking setup"
  ];

  const addOnServices = [
    { name: "Extra Shoot Day", price: "$400", description: "Additional on-location filming session for seasonal menus or special events" },
    { name: "Photo Package", price: "$250", description: "High-resolution photos for website, print materials, and additional social content" },
    { name: "Menu Launch Campaign", price: "$800", description: "Comprehensive content strategy for new menu items with teaser content and launch day coverage" },
    { name: "Rush Delivery", price: "$150", description: "48-hour turnaround for urgent content needs (subject to availability)" },
    { name: "Extra Revisions", price: "$75", description: "Additional revisions beyond your plan's included limit (per video)" },
    { name: "Influencer Collaboration", price: "$500", description: "Setup and management of influencer partnerships and collaborations" }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Full-Stack Social Media Growth
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From planning to posting to promoting, we handle every aspect of your social media video strategy so you can focus on running your restaurant.
          </p>
        </div>

        {/* Core Services */}
        <div className="mb-20">
          <FeatureGrid features={coreServices} />
        </div>

        {/* Detailed Service Sections */}
        
        {/* Video Production */}
        <section className="mb-20">
          <div className="bg-gray-50 rounded-3xl p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-12 h-12 bg-red-500 text-white rounded-xl flex items-center justify-center mb-6">
                  <Camera className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Professional Food Videography
                </h2>
                <p className="text-gray-600 mb-6">
                  Our experienced videographers specialize in food content, bringing professional equipment and expertise directly to your restaurant. Each 2-3 hour shoot captures multiple dishes with various angles, movements, and styling approaches.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Professional lighting and camera equipment</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Food styling and presentation guidance</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Multiple angles and movement variations</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Kitchen workflow integration</span>
                  </li>
                </ul>
                <Button 
                  className="bg-red-500 hover:bg-red-600 text-white"
                  onClick={() => navigate(createPageUrl('Process'))}
                >
                  See Our Process
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="lg:justify-self-center">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Professional food videography setup"
                    className="rounded-2xl shadow-xl max-w-md w-full"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 rounded-2xl flex items-center justify-center">
                    <Play className="w-12 h-12 text-white opacity-80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Editing */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[9/16] bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <Play className="w-8 h-8 text-white" />
                </div>
                <div className="aspect-[9/16] bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mt-8">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <div className="lg:order-2">
              <div className="w-12 h-12 bg-red-500 text-white rounded-xl flex items-center justify-center mb-6">
                <Edit3 className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Expert Video Editing & Optimization
              </h2>
              <p className="text-gray-600 mb-6">
                Our editing team stays current with platform trends, viral formats, and best practices to ensure your content has maximum impact. Every video is crafted to stop the scroll and drive engagement.
              </p>
              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {editingDetails.map((detail, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>
              <Button 
                className="bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                onClick={() => navigate(createPageUrl('Portfolio'))}
              >
                View Examples
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Distribution */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-8 lg:p-16 text-white">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-6">
                  <Share2 className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold mb-6">
                  Strategic Multi-Platform Publishing
                </h2>
                <p className="text-red-100 mb-6">
                  We don't just post your content—we strategically distribute it across platforms with optimized timing, hashtags, and formatting to maximize reach and engagement.
                </p>
                <div className="grid md:grid-cols-2 gap-3 mb-8">
                  {distributionFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0" />
                      <span className="text-sm text-red-100">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:justify-self-center">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold">TT</span>
                    </div>
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold">IG</span>
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold">FB</span>
                    </div>
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold">YT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ads Management */}
        <section className="mb-20">
          <Card className="shadow-lg">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 bg-red-500 text-white rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <CardTitle className="text-3xl font-bold text-gray-900">
                Social Media Advertising Management
              </CardTitle>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Amplify your organic content with targeted advertising campaigns on TikTok and Meta platforms. We handle setup, optimization, and reporting while you maintain control of your ad spend.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {adServices.map((service, index) => (
                  <div key={index} className="text-center">
                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="font-bold">{index + 1}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{service}</p>
                  </div>
                ))}
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Ad spend is billed directly by TikTok and Meta platforms. We manage campaigns and optimization within your chosen plan.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Add-On Services */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Add-On Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Customize your package with additional services tailored to your specific needs and marketing calendar.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOnServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                    <span className="text-xl font-bold text-red-500">{service.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gray-50 rounded-3xl p-8 lg:p-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Social Media?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Let's create a custom strategy that fits your restaurant's unique needs and goals. Every package includes a comprehensive consultation and content strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-red-500 hover:bg-red-600 text-white px-8"
                onClick={() => navigate(createPageUrl('Pricing'))}
              >
                View Pricing Plans
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-50 px-8"
                onClick={() => navigate(createPageUrl('Contact'))}
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
