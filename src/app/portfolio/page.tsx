'use client';

import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Calendar, Users, TrendingUp, Award, Filter, Search, Eye, Code, Smartphone, Server, Globe } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  client: string;
  duration: string;
  year: string;
  results: string[];
  features: string[];
  liveUrl?: string;
  caseStudy: string;
}

interface PortfolioData {
  projects: Project[];
  stats: {
    totalProjects: number;
    happyClients: number;
    yearsExperience: number;
    successRate: number;
  };
}

const PortfolioPage: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        const response = await fetch('/portfolio.json');
        const data = await response.json();
        setPortfolioData(data);
      } catch (error) {
        console.error('Error fetching portfolio data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading portfolio data</p>
        </div>
      </div>
    );
  }

  const { projects, stats } = portfolioData;

  const categories = [
    { value: 'all', label: 'Semua Project', icon: <Globe className="w-4 h-4" /> },
    { value: 'web', label: 'Web Development', icon: <Code className="w-4 h-4" /> },
    { value: 'mobile', label: 'Mobile Apps', icon: <Smartphone className="w-4 h-4" /> },
    { value: 'backend', label: 'Backend & API', icon: <Server className="w-4 h-4" /> }
  ];

  const portfolioItems = projects.length > 0 ? projects : [
    {
      id: 1,
      title: "E-Commerce Platform - FashionHub",
      category: "web",
      description: "Platform e-commerce lengkap dengan sistem inventory, payment gateway, dan admin dashboard yang powerful.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      client: "FashionHub Indonesia",
      duration: "3 bulan",
      year: "2024",
      results: [
        "300% peningkatan penjualan online",
        "50% pengurangan waktu proses order",
        "10,000+ user aktif bulanan"
      ],
      features: [
        "Multi-vendor marketplace",
        "Real-time inventory tracking",
        "Advanced search & filtering",
        "Mobile-responsive design",
        "Payment gateway integration"
      ],
      liveUrl: "https://fashionhub.example.com",
      caseStudy: "Klien mengalami kesulitan mengelola inventory dan proses order yang manual. Kami membangun platform yang mengotomatisasi seluruh proses bisnis mereka."
    },
    {
      id: 2,
      title: "FinTech Mobile App - PayEasy",
      category: "mobile",
      description: "Aplikasi mobile banking dengan fitur transfer, pembayaran, dan investasi yang user-friendly dan secure.",
      image: "/api/placeholder/600/400",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase", "Biometric Auth"],
      client: "PayEasy Financial",
      duration: "4 bulan",
      year: "2024",
      results: [
        "100,000+ downloads dalam 6 bulan",
        "4.8/5 rating di App Store",
        "99.9% uptime reliability"
      ],
      features: [
        "Biometric authentication",
        "Real-time transactions",
        "Investment portfolio",
        "Bill payment integration",
        "24/7 customer support chat"
      ],
      liveUrl: "https://apps.apple.com/payeasy",
      caseStudy: "Startup fintech membutuhkan aplikasi mobile yang dapat bersaing dengan bank besar. Kami menciptakan UX yang superior dengan keamanan tingkat enterprise."
    },
    {
      id: 3,
      title: "Healthcare Management System",
      category: "web",
      description: "Sistem manajemen rumah sakit terintegrasi dengan appointment booking, medical records, dan billing.",
      image: "/api/placeholder/600/400",
      technologies: ["Vue.js", "Laravel", "MySQL", "Redis", "Docker"],
      client: "RS Sehat Sentosa",
      duration: "5 bulan",
      year: "2023",
      results: [
        "70% pengurangan waktu administrasi",
        "95% kepuasan pasien",
        "Zero data loss sejak implementasi"
      ],
      features: [
        "Patient management system",
        "Online appointment booking",
        "Electronic medical records",
        "Billing & insurance integration",
        "Doctor scheduling system"
      ],
      liveUrl: "https://rs-sehatsentosa.com",
      caseStudy: "Rumah sakit menghadapi masalah antrian panjang dan pencatatan manual. Solusi digital kami meningkatkan efisiensi operasional secara signifikan."
    },
    {
      id: 4,
      title: "Logistics API Platform",
      category: "backend",
      description: "API platform untuk tracking pengiriman real-time dengan integrasi multiple courier services.",
      image: "/api/placeholder/600/400",
      technologies: ["Go", "PostgreSQL", "Redis", "Kubernetes", "gRPC"],
      client: "LogiTech Solutions",
      duration: "2 bulan",
      year: "2024",
      results: [
        "1M+ API calls per day",
        "99.99% API uptime",
        "50ms average response time"
      ],
      features: [
        "Real-time tracking API",
        "Multi-courier integration",
        "Webhook notifications",
        "Rate limiting & caching",
        "Comprehensive documentation"
      ],
      liveUrl: "https://api.logitech-solutions.com",
      caseStudy: "Perusahaan logistik membutuhkan API yang dapat handle traffic tinggi dan integrasi dengan berbagai kurir. Kami bangun arsitektur microservices yang scalable."
    },
    {
      id: 5,
      title: "EdTech Learning Platform",
      category: "web",
      description: "Platform pembelajaran online dengan video streaming, quiz interaktif, dan progress tracking.",
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "Python", "Django", "PostgreSQL", "AWS S3"],
      client: "EduSmart Academy",
      duration: "4 bulan",
      year: "2023",
      results: [
        "5,000+ siswa aktif",
        "85% completion rate",
        "4.7/5 rating dari instruktur"
      ],
      features: [
        "HD video streaming",
        "Interactive quizzes",
        "Progress analytics",
        "Discussion forums",
        "Certificate generation"
      ],
      liveUrl: "https://edusmart-academy.com",
      caseStudy: "Institusi pendidikan ingin beralih ke pembelajaran online. Kami ciptakan platform yang engaging dengan fitur interaktif untuk meningkatkan partisipasi siswa."
    },
    {
      id: 6,
      title: "Food Delivery App - TasteRush",
      category: "mobile",
      description: "Aplikasi food delivery dengan real-time tracking, multiple payment options, dan rating system.",
      image: "/api/placeholder/600/400",
      technologies: ["Flutter", "Firebase", "Google Maps", "Stripe", "Push Notifications"],
      client: "TasteRush Startup",
      duration: "3 bulan",
      year: "2023",
      results: [
        "50,000+ orders dalam 3 bulan",
        "200+ restaurant partners",
        "25 menit average delivery time"
      ],
      features: [
        "Real-time order tracking",
        "Multiple payment methods",
        "Restaurant discovery",
        "Rating & review system",
        "Loyalty program"
      ],
      liveUrl: "https://apps.google.com/tasterush",
      caseStudy: "Startup food delivery ingin bersaing dengan pemain besar. Kami fokus pada UX yang smooth dan fitur unik seperti group ordering untuk diferensiasi."
    }
  ];

  const filteredPortfolio = portfolioItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const statsDisplay = [
    { label: "Projects Completed", value: `${stats.totalProjects}+`, icon: <Award className="w-6 h-6" /> },
    { label: "Happy Clients", value: `${stats.happyClients}+`, icon: <Users className="w-6 h-6" /> },
    { label: "Years Experience", value: `${stats.yearsExperience}+`, icon: <Calendar className="w-6 h-6" /> },
    { label: "Success Rate", value: `${stats.successRate}%`, icon: <TrendingUp className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Portfolio & <span className="text-blue-600">Case Studies</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Lihat hasil kerja nyata kami dan bagaimana kami membantu klien mencapai tujuan bisnis mereka
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {statsDisplay.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <div className="text-blue-600">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.icon}
                  <span className="ml-2">{category.label}</span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari project atau teknologi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredPortfolio.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Project Image */}
                <div className="h-64 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      {item.category === 'web' && <Code className="w-10 h-10 text-white" />}
                      {item.category === 'mobile' && <Smartphone className="w-10 h-10 text-white" />}
                      {item.category === 'backend' && <Server className="w-10 h-10 text-white" />}
                    </div>
                    <p className="text-gray-600 font-medium">{item.title}</p>
                  </div>
                </div>

                <div className="p-8">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.client} • {item.year}</p>
                    </div>
                    <div className="flex space-x-2">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 mb-6">{item.description}</p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Results:</h4>
                    <div className="space-y-2">
                      {item.results.map((result, index) => (
                        <div key={index} className="flex items-center">
                          <TrendingUp className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Case Study */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Case Study:</h4>
                    <p className="text-gray-700 text-sm">{item.caseStudy}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Duration: {item.duration}
                    </div>
                    <Link
                      href="/hire"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
                    >
                      Start Similar Project
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPortfolio.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No projects found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ingin Project Anda Menjadi Success Story Berikutnya?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Mari diskusikan bagaimana kami dapat membantu mewujudkan visi teknologi Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/hire"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;