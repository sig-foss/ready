'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Target, 
  BookOpen, 
  Globe,
  Award,
  TrendingUp,
  ArrowRight,
  Search
} from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Mehari',
      role: 'Project Director',
      expertise: 'Climate Adaptation Strategy',
      image: '/api/team/sarah.jpg'
    },
    {
      name: 'Michael Tesfamariam',
      role: 'Technical Lead',
      expertise: 'Renewable Energy Systems',
      image: '/api/team/michael.jpg'
    },
    {
      name: 'Dr. Elena Ghebrehiwot',
      role: 'Policy Advisor',
      expertise: 'Environmental Policy',
      image: '/api/team/elena.jpg'
    },
    {
      name: 'Yonas Kifle',
      role: 'Stakeholder Engagement',
      expertise: 'Community Development',
      image: '/api/team/yonas.jpg'
    }
  ];

  const achievements = [
    {
      icon: <Target className="h-8 w-8" />,
      title: 'National Strategy',
      description: 'Developed comprehensive climate readiness framework for Eritrea',
      value: '2023'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Stakeholder Engagement',
      description: 'Engaged over 500 stakeholders across all regions',
      value: '500+'
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Knowledge Resources',
      description: 'Curated 150+ resources and tools for climate readiness',
      value: '150+'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Regional Impact',
      description: 'Supporting climate readiness across East Africa',
      value: '8+ Countries'
    }
  ];

  const partners = [
    {
      name: 'Green Climate Fund',
      logo: '/api/partners/gcf.png',
      description: 'Primary funding partner for climate readiness initiatives'
    },
    {
      name: 'UNDP',
      logo: '/api/partners/undp.png',
      description: 'Technical support and capacity building'
    },
    {
      name: 'World Bank',
      logo: '/api/partners/worldbank.png',
      description: 'Financial and technical assistance'
    },
    {
      name: 'African Development Bank',
      logo: '/api/partners/afdb.png',
      description: 'Regional development partner'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">RE</span>
              </div>
              <span className="font-semibold text-lg hidden sm:inline-block">
                Readiness Eritrea
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              {['About Readiness Eritrea', 'Tools & Guidance', 'Results', 'Success Stories', 'Policy'].map((item) => (
                <button
                  key={item}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              EN
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/eritrea-landscape.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              About Readiness Eritrea
            </h1>
            <p className="text-xl md:text-2xl mb-6 drop-shadow-md max-w-3xl mx-auto">
              Empowering Eritrea's climate resilience through strategic planning, capacity building, and innovative solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                <BookOpen className="h-5 w-5 mr-2" />
                Explore Resources
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                <Users className="h-5 w-5 mr-2" />
                Contact Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  To strengthen Eritrea's capacity to address climate change impacts through comprehensive readiness strategies, 
                  building resilient communities, and fostering sustainable development across all sectors.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Target className="h-3 w-3 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Strategic Planning</h3>
                      <p className="text-gray-600">Develop evidence-based climate adaptation and mitigation strategies</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Users className="h-3 w-3 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Capacity Building</h3>
                      <p className="text-gray-600">Enhance institutional and technical capabilities for climate action</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Globe className="h-3 w-3 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Knowledge Sharing</h3>
                      <p className="text-gray-600">Facilitate exchange of best practices and innovative solutions</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="text-center">
                      <CardHeader>
                        <div className="mx-auto mb-4">
                          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                            {achievement.icon}
                          </div>
                        </div>
                        <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-3">{achievement.description}</p>
                        <div className="text-2xl font-bold text-green-600">{achievement.value}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated professionals working to advance climate readiness in Eritrea
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-gray-400" />
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription className="text-green-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="mb-3">
                    {member.expertise}
                  </Badge>
                  <p className="text-sm text-gray-600">
                    Leading initiatives in {member.expertise.toLowerCase()} and capacity building programs.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Collaborating with leading organizations to drive climate readiness action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-8 w-8 text-gray-400" />
                  </div>
                  <CardTitle className="text-lg">{partner.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              Get Involved in Climate Readiness
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
              Join us in building a climate-resilient Eritrea. Explore our resources, 
              connect with experts, and contribute to our collective efforts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                <TrendingUp className="h-5 w-5 mr-2" />
                View Success Stories
              </Button>
              <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
                <BookOpen className="h-5 w-5 mr-2" />
                Access Resources
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-xs">RE</span>
              </div>
              <span className="text-sm">
                © 2024 Readiness Eritrea. All rights reserved.
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <span>Powered by Climate Technology Centre</span>
              <span>v1.0.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}