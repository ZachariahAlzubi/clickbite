
import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Camera, Edit3, Share2, TrendingUp, Users, Play, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSection from "../components/ui/hero-section";
import FeatureGrid from "../components/ui/feature-grid";
import TestimonialCarousel from "../components/ui/testimonial-carousel";

export default function HomePage() {
  const navigate = useNavigate();

  const heroStats = [
    { value: "500K+", label: "Views Generated" },
    { value: "150+", label: "Restaurants Served" },
    { value: "85%", label: "Avg Engagement Lift" }
  ];

  const services = [
    {
      icon: Camera,
      title: "Professional Shoot",
      description: "We capture your best dishes with cinematic quality, perfect lighting, and mouth-watering angles that stop the scroll."
    },
    {
      icon: Edit3,
      title: "Viral-Ready Editing",
      description: "Trending audio, captivating hooks, dynamic captions, and seamless transitions that follow platform best practices."
    },
    {
      icon: Share2,
      title: "Multi-Platform Publishing",
      description: "Optimized posting across TikTok, Instagram Reels, Facebook, and YouTube Shorts with strategic hashtag research."
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Detailed monthly reports showing views, engagement rates, follower growth, and actionable insights for improvement."
    },
    {
      icon: Users,
      title: "Ad Campaign Management",
      description: "Meta and TikTok advertising setup, creative A/B testing, audience targeting, and budget optimization."
    },
    {
      icon: CheckCircle,
      title: "Brand Consistency",
      description: "Maintain your restaurant's unique voice and aesthetic while maximizing discoverability and engagement."
    }
  ];

  const processSteps = [
    { step: 1, title: "Brand Audit", description: "We analyze your current social presence and identify opportunities" },
    { step: 2, title: "Content Planning", description: "Strategic planning of dishes to feature and content themes" },
    { step: 3, title: "Professional Shoot", description: "2-3 hour on-location filming of your signature dishes" },
    { step: 4, title: "Viral-Ready Editing", description: "Expert editing with trending elements and platform optimization" },
    { step: 5, title: "Client Approval", description: "Review and approve content before it goes live" },
    { step: 6, title: "Strategic Publishing", description: "Optimized posting and performance tracking across platforms" }
  ];

  const testimonials = [
    {
      quote: "Clickbite transformed our social media presence completely. We went from 200 followers to 15K in just 4 months, and our weekend reservations are consistently booked out.",
      name: "Maria Rodriguez",
      title: "Owner",
      company: "Bella Vista Italian"
    },
    {
      quote: "The quality of their video content is incredible. Every post looks professionally produced, and we're seeing 3x more engagement than our previous content.",
      name: "Chef David Kim",
      title: "Head Chef",
      company: "Seoul Kitchen"
    },
    {
      quote: "Our delivery orders increased by 40% after just two months of working with Clickbite. The ROI has been phenomenal.",
      name: "Jennifer Thompson",
      title: "Manager",
      company: "Downtown Burger Co."
    }
  ];

  return (
    <div>
      <HeroSection 
        title="Short-form food videos that fill seats"
        subtitle="We plan, shoot, edit, post, and optimize your TikTok & Reels for a flat monthly rate. Turn hungry scrollers into paying guests."
        primaryCTA={{
          text: "See Plans",
          onClick: () => navigate(createPageUrl('Pricing'))
        }}
        secondaryCTA={{
          text: "Watch Examples",
          onClick: () => navigate(createPageUrl('Portfolio'))
        }}
        stats={heroStats}
        backgroundImage="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Social Proof Strip */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">
            Trusted by restaurants across the country
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
            {['Restaurant A', 'Cafe B', 'Bistro C', 'Kitchen D'].map((name, i) => (
              <div key={i} className="text-xl font-bold text-gray-400">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Full-Stack Social Growth
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to conversion, we handle every aspect of your social media video strategy
            </p>
          </div>

          <FeatureGrid features={services} />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven 6-step process delivers consistent, high-performing content every month
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center font-bold mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Real Results from Real Restaurants
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our clients see measurable growth in engagement, followers, and most importantly - revenue
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">2.3M+</div>
              <div className="text-gray-600">Total Views Generated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">340%</div>
              <div className="text-gray-600">Average Engagement Increase</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">89%</div>
              <div className="text-gray-600">Client Revenue Growth</div>
            </div>
          </div>

          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Fill More Seats?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join 150+ restaurants already growing their business with scroll-stopping video content
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-red-600 hover:bg-gray-100 hover:text-red-700 px-8 py-4 text-lg font-semibold"
              onClick={() => navigate(createPageUrl('Contact'))}
            >
              Get Free Content Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg font-semibold transition-colors"
              onClick={() => navigate(createPageUrl('Pricing'))}
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
