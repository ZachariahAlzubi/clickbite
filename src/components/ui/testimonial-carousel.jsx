import React from "react";
import { Star, Quote } from "lucide-react";

export default function TestimonialCarousel({ testimonials }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (!testimonials || testimonials.length === 0) return null;

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 lg:p-12">
      <div className="flex items-center mb-6">
        <Quote className="w-8 h-8 text-red-500 mr-4" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>

      <blockquote className="text-xl lg:text-2xl font-medium text-gray-900 mb-8 leading-relaxed">
        "{currentTestimonial.quote}"
      </blockquote>

      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold text-gray-900 text-lg">
            {currentTestimonial.name}
          </div>
          <div className="text-gray-600">
            {currentTestimonial.title}, {currentTestimonial.company}
          </div>
        </div>

        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-red-500' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}