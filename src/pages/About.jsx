import React, { useState, useEffect } from "react";
import { TeamMember } from "@/api/entities";
import { Award, Users, Target, Zap } from "lucide-react";

export default function AboutPage() {
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    const members = await TeamMember.list('order');
    setTeamMembers(members);
  };

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "Every piece of content we create is designed to drive real business results - more followers, more engagement, more customers."
    },
    {
      icon: Zap,
      title: "Speed & Quality",
      description: "We deliver professional-grade content fast without compromising on quality. Your restaurant can't wait for perfect timing."
    },
    {
      icon: Users,
      title: "Partnership Approach",
      description: "We're not just a service provider - we're your social media partners, invested in your long-term success."
    },
    {
      icon: Award,
      title: "Transparency",
      description: "Clear pricing, honest communication, and detailed reporting. You always know what you're getting and how it's performing."
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            We're Obsessed with Restaurant Success
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Founded by restaurant industry veterans who understand the unique challenges of food service marketing, Clickbite was born from a simple observation: great food deserves great storytelling.
          </p>
        </div>

        {/* Mission Story */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why We Started Clickbite
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                After watching countless amazing restaurants struggle with social media while chain brands dominated TikTok and Instagram, we knew something had to change.
              </p>
              <p>
                The problem wasn't the food - independent restaurants consistently serve better meals than their corporate competitors. The problem was storytelling. These incredible businesses lacked the resources and expertise to showcase their food in the scroll-stopping way today's diners discover new places to eat.
              </p>
              <p>
                So we built Clickbite: a done-for-you solution that gives independent restaurants the same video marketing power as the biggest chains, without the massive marketing budgets.
              </p>
            </div>
          </div>
          <div className="lg:justify-self-center">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Restaurant kitchen"
              className="rounded-2xl shadow-xl max-w-md w-full"
            />
          </div>
        </div>

        {/* Values */}
        <div className="bg-gray-50 rounded-3xl p-8 lg:p-16 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-red-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        {teamMembers.length > 0 && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Meet the Team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div key={member.id} className="text-center">
                  <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                    {member.headshot_url ? (
                      <img 
                        src={member.headshot_url} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-red-500 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-8 lg:p-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-12">
            By the Numbers
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-red-100">Restaurants Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">2.3M+</div>
              <div className="text-red-100">Views Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">89%</div>
              <div className="text-red-100">Client Revenue Growth</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24hrs</div>
              <div className="text-red-100">Average Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}