
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Services', href: createPageUrl('Services') },
    { name: 'Pricing', href: createPageUrl('Pricing') },
    { name: 'Portfolio', href: createPageUrl('Portfolio') },
    { name: 'Process', href: createPageUrl('Process') },
    { name: 'About', href: createPageUrl('About') },
    { name: 'Blog', href: createPageUrl('Blog') }
  ];

  const isActive = (href) => location.pathname === href;

  return (
    <div className="min-h-screen bg-white">
      <style jsx>{`
        :root {
          --primary: #FF4D3E;
          --primary-dark: #E63E2F;
          --dark: #121212;
          --light: #F8F8F8;
          --accent: #FFC857;
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.5 5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 0 0-5h-3zM6 5a4 4 0 0 1 4-4h3a4 4 0 0 1 0 8h-3a4 4 0 0 1-4-4z" />
                  <path d="M10 14.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
                  <path d="M8 16.5a2.5 2.5 0 1 0 4 0 2.5 2.5 0 0 0-4 0z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">Clickbite</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-red-500 font-semibold'
                      : 'text-gray-700 hover:text-red-500'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link to={createPageUrl('Contact')}>
                <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">
                  Get Quote
                </Button>
              </Link>
              <Link to={createPageUrl('Pricing')}>
                <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                  See Plans
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-500 hover:bg-gray-50 rounded-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Link to={createPageUrl('Contact')} className="block" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full border-red-200 text-red-600 hover:bg-red-50">
                    Get Quote
                  </Button>
                </Link>
                <Link to={createPageUrl('Pricing')} className="block" onClick={() => setMobileMenuOpen(false)}>
                  <Button size="sm" className="w-full bg-red-500 hover:bg-red-600 text-white">
                    See Plans
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.5 5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 0 0-5h-3zM6 5a4 4 0 0 1 4-4h3a4 4 0 0 1 0 8h-3a4 4 0 0 1-4-4z" />
                    <path d="M10 14.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Clickbite</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Scroll-stopping food videos. Full-stack social growth. We help restaurants turn hungry scrollers into paying guests.
              </p>
              <div className="flex items-center gap-4">
                <a href="mailto:hello@clickbite.media" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  hello@clickbite.media
                </a>
                <a href="tel:+1234567890" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  (123) 456-7890
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('Services')} className="text-gray-300 hover:text-white transition-colors">Video Production</Link></li>
                <li><Link to={createPageUrl('Services')} className="text-gray-300 hover:text-white transition-colors">Content Strategy</Link></li>
                <li><Link to={createPageUrl('Services')} className="text-gray-300 hover:text-white transition-colors">Social Media Ads</Link></li>
                <li><Link to={createPageUrl('Process')} className="text-gray-300 hover:text-white transition-colors">How It Works</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('About')} className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                <li><Link to={createPageUrl('Portfolio')} className="text-gray-300 hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link to={createPageUrl('Careers')} className="text-gray-300 hover:text-white transition-colors">Careers</Link></li>
                <li><Link to={createPageUrl('Blog')} className="text-gray-300 hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 Clickbite. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link to={createPageUrl('Privacy')} className="text-gray-400 hover:text-white text-sm transition-colors">Privacy</Link>
              <Link to={createPageUrl('Terms')} className="text-gray-400 hover:text-white text-sm transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
