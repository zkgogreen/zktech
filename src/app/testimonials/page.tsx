'use client';

import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Award, Users, TrendingUp, CheckCircle, Calendar, MapPin, Building, Globe } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  location: string;
  rating: number;
  category: string;
  project: string;
  duration: string;
  budget: string;
  image: string;
  quote: string;
  results: string[];
  videoTestimonial: boolean;
}

interface TestimonialStats {
  totalClients: number;
  averageRating: number;
  projectsCompleted: number;
  satisfactionRate: number;
}

interface TestimonialsData {
  testimonials: Testimonial[];
  stats: any[];
}

const TestimonialsPage: React.FC = () => {
  const [testimonialsData, setTestimonialsData] = useState<TestimonialsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchTestimonialsData = async () => {
      try {
        const response = await fetch('/testimonials.json');
        const data = await response.json();
        setTestimonialsData(data);
      } catch (error) {
        console.error('Error fetching testimonials data:', error);
        // Fallback to default data
        setTestimonialsData({ testimonials: defaultTestimonials, stats: defaultStats });
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonialsData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading testimonials...</p>
        </div>
      </div>
    );
  }

  const defaultTestimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO",
      company: "TechStart Indonesia",
      location: "Jakarta",
      rating: 5,
      category: "web",
      project: "E-commerce Platform",
      duration: "6 minggu",
      budget: "Rp 45.000.000",
      image: "/api/placeholder/80/80",
      quote: "zktechno berhasil mengembangkan platform e-commerce kami dalam waktu 6 minggu. Kualitas code sangat baik, komunikasi lancar, dan hasil akhir melebihi ekspektasi. Tim mereka sangat profesional dan responsif terhadap feedback.",
      results: [
        "Website loading speed 3x lebih cepat",
        "Conversion rate naik 40%",
        "Mobile responsive perfect",
        "SEO score 95/100"
      ],
      videoTestimonial: true
    },
    {
      id: 2,
      name: "Ahmad Rizki",
      position: "Founder",
      company: "FoodDelivery App",
      location: "Bandung",
      rating: 5,
      category: "mobile",
      project: "Mobile App Development",
      duration: "8 minggu",
      budget: "Rp 60.000.000",
      image: "/api/placeholder/80/80",
      quote: "Aplikasi mobile yang dikembangkan zktechno sangat smooth dan user-friendly. Mereka memahami kebutuhan bisnis kami dan memberikan solusi yang tepat. Support after-launch juga excellent.",
      results: [
        "App store rating 4.8/5",
        "10,000+ downloads dalam 2 bulan",
        "Crash rate < 0.1%",
        "User retention 85%"
      ],
      videoTestimonial: false
    },
    {
      id: 3,
      name: "Lisa Chen",
      position: "CTO",
      company: "FinTech Solutions",
      location: "Surabaya",
      rating: 5,
      category: "backend",
      project: "API & Backend System",
      duration: "10 minggu",
      budget: "Rp 80.000.000",
      image: "/api/placeholder/80/80",
      quote: "zktechno membangun backend system yang robust dan scalable untuk aplikasi fintech kami. Security implementation sangat baik, dan performance handling untuk high traffic impressive. Highly recommended!",
      results: [
        "Handle 100,000+ concurrent users",
        "99.9% uptime",
        "API response time < 100ms",
        "Zero security incidents"
      ],
      videoTestimonial: true
    },
    {
      id: 4,
      name: "David Pratama",
      position: "Product Manager",
      company: "EdTech Startup",
      location: "Yogyakarta",
      rating: 5,
      category: "web",
      project: "Learning Management System",
      duration: "12 minggu",
      budget: "Rp 75.000.000",
      image: "/api/placeholder/80/80",
      quote: "Platform LMS yang dikembangkan zktechno sangat comprehensive. Fitur-fitur yang kompleks berhasil diimplementasikan dengan baik. Tim mereka sangat detail dan selalu memberikan update progress secara berkala.",
      results: [
        "Support 50,000+ students",
        "Video streaming tanpa lag",
        "Interactive quiz system",
        "Real-time collaboration tools"
      ],
      videoTestimonial: false
    },
    {
      id: 5,
      name: "Maria Santos",
      position: "Operations Director",
      company: "Logistics Company",
      location: "Medan",
      rating: 5,
      category: "optimization",
      project: "Legacy System Modernization",
      duration: "16 minggu",
      budget: "Rp 120.000.000",
      image: "/api/placeholder/80/80",
      quote: "zktechno berhasil modernisasi sistem legacy kami yang sudah berumur 10 tahun. Proses migrasi data berjalan lancar tanpa downtime. Sistem baru 5x lebih cepat dan mudah digunakan.",
      results: [
        "Processing speed 5x faster",
        "Zero data loss during migration",
        "User training time reduced 70%",
        "Operational cost down 30%"
      ],
      videoTestimonial: true
    },
    {
      id: 6,
      name: "Budi Santoso",
      position: "IT Manager",
      company: "Manufacturing Corp",
      location: "Semarang",
      rating: 5,
      category: "enterprise",
      project: "Enterprise Resource Planning",
      duration: "20 minggu",
      budget: "Rp 200.000.000",
      image: "/api/placeholder/80/80",
      quote: "Implementasi ERP system oleh zktechno sangat professional. Mereka memahami kompleksitas bisnis manufacturing dan memberikan solusi yang tepat sasaran. ROI tercapai dalam 6 bulan.",
      results: [
        "Inventory accuracy 99.5%",
        "Production efficiency +25%",
        "Report generation automated",
        "Integration with 15+ systems"
      ],
      videoTestimonial: false
    }
  ];

  const defaultStats = [
    {
      number: "150+",
      label: "Happy Clients",
      icon: Users
    },
    {
      number: "4.9/5",
      label: "Average Rating",
      icon: Star
    },
    {
      number: "98%",
      label: "Project Success Rate",
      icon: CheckCircle
    },
    {
      number: "100%",
      label: "On-Time Delivery",
      icon: Calendar
    }
  ];

  const testimonials = testimonialsData?.testimonials || defaultTestimonials;
  const stats = testimonialsData?.stats || defaultStats;

  const categories = [
    { id: 'all', label: 'Semua Project', count: testimonials.length },
    { id: 'web', label: 'Web Development', count: testimonials.filter(t => t.category === 'web').length },
    { id: 'mobile', label: 'Mobile Apps', count: testimonials.filter(t => t.category === 'mobile').length },
    { id: 'backend', label: 'Backend/API', count: testimonials.filter(t => t.category === 'backend').length },
    { id: 'optimization', label: 'Optimization', count: testimonials.filter(t => t.category === 'optimization').length },
    { id: 'enterprise', label: 'Enterprise', count: testimonials.filter(t => t.category === 'enterprise').length }
  ];

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === selectedCategory);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Testimoni <span className="text-blue-600">Klien</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Dengarkan langsung dari klien yang telah merasakan kualitas layanan zktechno. 
              Kepuasan mereka adalah prioritas utama kami.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const iconMap: { [key: string]: React.ComponentType<any> } = {
                Users,
                Star,
                CheckCircle,
                TrendingUp,
                Calendar
              };
              const IconComponent = iconMap[stat.icon] || Users;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="bg-blue-100 p-4 rounded-full">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentTestimonial(0);
                }}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cerita Sukses Klien Kami
            </h2>
            <p className="text-xl text-gray-600">
              Project nyata dengan hasil yang terukur
            </p>
          </div>

          {filteredTestimonials.length > 0 && (
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Testimonial Content */}
                  <div>
                    <div className="flex items-center mb-6">
                      <Quote className="w-12 h-12 text-blue-600 mr-4" />
                      <div className="flex">
                        {renderStars(filteredTestimonials[currentTestimonial].rating)}
                      </div>
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                      "{filteredTestimonials[currentTestimonial].quote}"
                    </blockquote>
                    
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg">
                          {filteredTestimonials[currentTestimonial].name}
                        </div>
                        <div className="text-gray-600">
                          {filteredTestimonials[currentTestimonial].position} at {filteredTestimonials[currentTestimonial].company}
                        </div>
                        <div className="flex items-center text-gray-500 text-sm mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          {filteredTestimonials[currentTestimonial].location}
                        </div>
                      </div>
                    </div>

                    {filteredTestimonials[currentTestimonial].videoTestimonial && (
                      <div className="flex items-center text-blue-600 font-medium">
                        <Play className="w-5 h-5 mr-2" />
                        Video Testimonial Available
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Project Details</h3>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Project:</span>
                        <span className="font-medium text-gray-900">{filteredTestimonials[currentTestimonial].project}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-medium text-gray-900">{filteredTestimonials[currentTestimonial].duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Investment:</span>
                        <span className="font-medium text-gray-900">{filteredTestimonials[currentTestimonial].budget}</span>
                      </div>
                    </div>

                    <h4 className="font-bold text-gray-900 mb-3">Key Results:</h4>
                    <ul className="space-y-2">
                      {filteredTestimonials[currentTestimonial]?.results?.map((result, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {result}
                        </li>
                      )) || []}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center mt-8 space-x-4">
                <button
                  onClick={prevTestimonial}
                  className="bg-white border border-gray-300 p-3 rounded-full hover:bg-gray-50 transition-colors"
                  disabled={filteredTestimonials.length <= 1}
                >
                  <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
                
                <div className="flex space-x-2">
                  {filteredTestimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextTestimonial}
                  className="bg-white border border-gray-300 p-3 rounded-full hover:bg-gray-50 transition-colors"
                  disabled={filteredTestimonials.length <= 1}
                >
                  <ChevronRight className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Semua Testimoni Klien
            </h2>
            <p className="text-xl text-gray-600">
              Lebih banyak cerita sukses dari berbagai industri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>

                <div className="flex mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                <p className="text-gray-700 mb-4 line-clamp-3">
                  "{testimonial.quote}"
                </p>

                <div className="border-t pt-4">
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Project:</strong> {testimonial.project}
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Duration:</strong> {testimonial.duration}
                  </div>
                </div>

                {testimonial.videoTestimonial && (
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    <Play className="w-4 h-4 mr-1" />
                    Video Available
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dipercaya Berbagai Industri
            </h2>
            <p className="text-xl text-gray-600">
              Dari startup hingga enterprise, kami melayani semua skala bisnis
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {/* Placeholder for company logos */}
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="bg-gray-200 h-16 rounded-lg flex items-center justify-center">
                <Building className="w-8 h-8 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Bergabunglah dengan Klien yang Puas
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Saatnya project Anda menjadi success story berikutnya. 
            Mulai konsultasi gratis sekarang!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/hire"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Award className="w-5 h-5 mr-2" />
              Mulai Project Sekarang
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;