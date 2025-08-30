
import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection({ 
  title, 
  subtitle, 
  primaryCTA, 
  secondaryCTA, 
  backgroundImage,
  stats 
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-red-900">
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              {primaryCTA && (
                <Button 
                  size="lg"
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold"
                  onClick={primaryCTA.onClick}
                >
                  {primaryCTA.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              )}
              {secondaryCTA && (
                <Button 
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold transition-colors"
                  onClick={secondaryCTA.onClick}
                >
                  <Play className="mr-2 h-5 w-5" />
                  {secondaryCTA.text}
                </Button>
              )}
            </div>

            {stats && (
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-700">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-300">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:justify-self-end">
            <div className="relative">
              <div className="w-full max-w-md mx-auto aspect-[4/5] bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-4 bg-gray-900 rounded-lg flex items-center justify-center">
                  <Play className="w-12 h-12 text-white opacity-80" />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-gray-900 font-bold text-sm">NEW!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
