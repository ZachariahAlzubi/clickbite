
import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Check, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import PricingTable from "../components/ui/pricing-table";

export default function PricingPage() {
  const navigate = useNavigate();

  const pricingPlans = [
    {
      name: "Basic",
      price: "750",
      description: "Perfect for single-location restaurants getting started",
      features: [
        "1 video per week (4 per month)",
        "1 professional shoot monthly",
        "Up to 2 revisions per video",
        "TikTok + Instagram posting",
        "Monthly performance report",
        "Basic hashtag strategy",
        "Content calendar planning"
      ],
      cta: "Start Basic",
      note: "Perfect for testing the waters"
    },
    {
      name: "Growth",
      price: "1,000",
      popular: true,
      description: "Most popular plan for established restaurants",
      features: [
        "2 videos per week (8 per month)",
        "1 professional shoot monthly",
        "Up to 3 revisions per video",
        "TikTok + Instagram + Facebook posting",
        "Monthly report + insights call",
        "Advanced hashtag research",
        "Ad management (up to 2 campaigns)",
        "Trending audio optimization",
        "Community management basics"
      ],
      cta: "Choose Growth",
      note: "Best value for growing restaurants"
    },
    {
      name: "Pro",
      price: "1,500",
      description: "For restaurants ready to dominate social media",
      features: [
        "4 videos per week (16 per month)",
        "Up to 2 professional shoots monthly",
        "Unlimited minor edits",
        "All platforms + YouTube Shorts",
        "Weekly performance snapshots",
        "Premium hashtag strategy",
        "Ad management (up to 4 campaigns)",
        "A/B creative testing",
        "Full community management",
        "Influencer collaboration setup",
        "Menu launch campaign support"
      ],
      cta: "Go Pro",
      note: "Maximum growth potential"
    }
  ];

  const faqs = [
    {
      question: "What's included in ad spend?",
      answer: "Ad spend is billed directly by TikTok and Meta platforms. We manage the campaigns, creative, targeting, and optimization within your chosen plan. Typical ad spend ranges from $500-2000/month depending on your market."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes! All plans are month-to-month with 30 days notice required for cancellation. We believe in earning your business every month."
    },
    {
      question: "Who owns the video content?",
      answer: "You own all video content we create. We provide you with high-resolution files and full commercial usage rights."
    },
    {
      question: "How long are the turnaround times?",
      answer: "First drafts are delivered within 5 business days of filming. Revisions typically take 1-2 business days."
    },
    {
      question: "Do you work with franchise locations?",
      answer: "Absolutely! We have special rates for multi-location franchises. Contact us for custom pricing on 3+ locations."
    },
    {
      question: "What if I need rush content?",
      answer: "Rush orders (under 48 hours) are available for an additional $150 fee, subject to availability."
    }
  ];

  const handlePlanSelect = (planName) => {
    navigate(`${createPageUrl('Contact')}?plan=${planName}`);
  };

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the plan that fits your restaurant's growth goals. All plans include professional filming, expert editing, and multi-platform posting.
          </p>
          <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
            <HelpCircle className="w-4 h-4" />
            Ad spend billed separately by platforms
          </div>
        </div>

        {/* Pricing Table */}
        <div className="mb-20">
          <PricingTable plans={pricingPlans} onPlanSelect={handlePlanSelect} />
        </div>

        {/* Add-ons */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Add-On Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Extra Shoot Day</h3>
              <p className="text-gray-600 mb-3">Additional on-location filming session</p>
              <div className="text-2xl font-bold text-red-500">$400</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Photo Package</h3>
              <p className="text-gray-600 mb-3">High-res photos for website and print</p>
              <div className="text-2xl font-bold text-red-500">$250</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Menu Launch Campaign</h3>
              <p className="text-gray-600 mb-3">Comprehensive content for new menu items</p>
              <div className="text-2xl font-bold text-red-500">$800</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Rush Delivery</h3>
              <p className="text-gray-600 mb-3">48-hour turnaround (subject to availability)</p>
              <div className="text-2xl font-bold text-red-500">$150</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Extra Revisions</h3>
              <p className="text-gray-600 mb-3">Beyond plan limits (per video)</p>
              <div className="text-2xl font-bold text-red-500">$75</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Influencer Collab</h3>
              <p className="text-gray-600 mb-3">Setup and manage influencer partnerships</p>
              <div className="text-2xl font-bold text-red-500">$500</div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Choose your plan or schedule a consultation to discuss your specific needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-red-500 hover:bg-red-600 text-white px-8"
              onClick={() => handlePlanSelect('growth')}
            >
              Start with Growth Plan
            </Button>
            <Button 
              size="lg"
              className="bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 transition-colors"
              onClick={() => navigate(createPageUrl('Contact'))}
            >
              Talk to Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
