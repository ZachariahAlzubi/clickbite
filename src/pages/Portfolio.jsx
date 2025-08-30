
import React, { useState, useEffect } from "react";
import { CaseStudy } from "@/api/entities";
import { Play, ExternalLink, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PortfolioPage() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [filteredStudies, setFilteredStudies] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedStudy, setSelectedStudy] = useState(null);

  useEffect(() => {
    loadCaseStudies();
  }, []);

  const loadCaseStudies = async () => {
    const studies = await CaseStudy.list('-created_date');
    setCaseStudies(studies);
    setFilteredStudies(studies);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setFilteredStudies(caseStudies);
    } else {
      setFilteredStudies(caseStudies.filter(study => study.cuisine_type === filter));
    }
  };

  const cuisineTypes = [
    { value: 'all', label: 'All Restaurants' },
    { value: 'italian', label: 'Italian' },
    { value: 'mexican', label: 'Mexican' },
    { value: 'american', label: 'American' },
    { value: 'asian', label: 'Asian' }
  ];

  if (selectedStudy) {
    return (
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={() => setSelectedStudy(null)}
            className="mb-8"
          >
            ← Back to Portfolio
          </Button>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-gray-900">{selectedStudy.title}</h1>
                <Badge className="bg-red-100 text-red-800 capitalize">
                  {selectedStudy.cuisine_type}
                </Badge>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">The Challenge</h2>
                  <p className="text-gray-600 mb-6">{selectedStudy.challenge}</p>
                  
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Our Strategy</h2>
                  <p className="text-gray-600 mb-6">{selectedStudy.strategy}</p>
                  
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Results</h2>
                  <p className="text-gray-600">{selectedStudy.results}</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Key Metrics</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-bold text-red-500">
                        {selectedStudy.metrics?.views?.toLocaleString() || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-600">Total Views</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">
                        {selectedStudy.metrics?.engagement_increase || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-600">Engagement Increase</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">
                        {selectedStudy.metrics?.follower_growth || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-600">Follower Growth</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedStudy.video_urls && selectedStudy.video_urls.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Sample Videos</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedStudy.video_urls.map((url, index) => (
                      <div key={index} className="aspect-[9/16] bg-gray-200 rounded-lg flex items-center justify-center">
                        <Play className="w-12 h-12 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedStudy.testimonial && (
                <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Client Testimonial</h2>
                  <blockquote className="text-lg text-gray-700 italic">
                    "{selectedStudy.testimonial}"
                  </blockquote>
                  <cite className="text-sm text-gray-600 mt-2 block">
                    — {selectedStudy.client_name}
                  </cite>
                </div>
              )}
            </div>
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
            Success Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we've helped restaurants across different cuisines and markets grow their social presence and drive real business results.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-12">
          <Tabs value={activeFilter} onValueChange={handleFilterChange}>
            <TabsList className="bg-white">
              {cuisineTypes.map((type) => (
                <TabsTrigger key={type.value} value={type.value} className="px-6 py-2">
                  {type.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <Card key={study.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={() => setSelectedStudy(study)}>
              <div className="aspect-video bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center relative">
                <Play className="w-12 h-12 text-white opacity-80" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white text-red-600 capitalize">
                    {study.cuisine_type}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 flex items-center gap-1 text-white text-sm">
                  <TrendingUp className="w-4 h-4" />
                  {study.metrics?.views ? `${(study.metrics.views / 1000000).toFixed(1)}M views` : 'View metrics'}
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {study.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {study.client_name}
                </p>
                <p className="text-gray-700 mb-4 line-clamp-3">
                  {study.challenge}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {study.metrics?.engagement_increase && (
                      <span>{study.metrics.engagement_increase} engagement</span>
                    )}
                  </div>
                  <ExternalLink className="w-4 h-4 text-red-500" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStudies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No case studies found for this filter.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join the restaurants that are already growing with scroll-stopping video content
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3">
                Start Your Growth Journey
              </Button>
              <Button className="bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 transition-colors">
                View Pricing Plans
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
