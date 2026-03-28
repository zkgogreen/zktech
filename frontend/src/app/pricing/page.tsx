'use client';

import React, { useState, useEffect } from 'react';
import { Check, X, Star, Clock, Users, Shield, Zap, Award, Calculator, ArrowRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface PricingPlan {
  name: string;
  description: string;
  price: {
    project: number;
    monthly: number;
  };
  duration: string;
  features: string[];
  notIncluded: string[];
  popular: boolean;
  color: string;
}

interface ComparisonItem {
  feature: string;
  zktechno: string;
  ai: string;
  freelancer: string;
}

interface AdditionalService {
  name: string;
  price: string;
  duration: string;
  description: string;
}

interface PricingData {
  plans: PricingPlan[];
  comparison: ComparisonItem[];
  additionalServices: AdditionalService[];
}

const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'project'>('project');
  const [pricingData, setPricingData] = useState<PricingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricingData = async () => {
      try {
        const response = await fetch('/pricing.json');
        const data = await response.json();
        setPricingData(data);
      } catch (error) {
        console.error('Error fetching pricing data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPricingData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading pricing...</p>
        </div>
      </div>
    );
  }

  if (!pricingData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading pricing data</p>
        </div>
      </div>
    );
  }

  const { plans: pricingPlans, comparison: comparisonData, additionalServices } = pricingData;

  const defaultPricingPlans = [
    {
      name: "Starter Project",
      description: "Perfect untuk project kecil dan MVP",
      price: {
        project: 15000000,
        monthly: 0
      },
      duration: "2-4 minggu",
      features: [
        "1 Developer dedicated",
        "Basic web/mobile app",
        "Responsive design",
        "Basic database setup",
        "3 revisions included",
        "1 bulan support",
        "Source code ownership",
        "Basic documentation"
      ],
      notIncluded: [
        "Advanced integrations",
        "Custom animations",
        "Performance optimization"
      ],
      popular: false,
      color: "blue"
    },
    {
      name: "Professional Project",
      description: "Ideal untuk bisnis yang butuh solusi lengkap",
      price: {
        project: 35000000,
        monthly: 25000000
      },
      duration: "4-8 minggu",
      features: [
        "2 Developer dedicated",
        "Full-stack development",
        "Advanced UI/UX design",
        "Database optimization",
        "API integrations",
        "Unlimited revisions",
        "3 bulan support",
        "Complete documentation",
        "Performance optimization",
        "SEO optimization",
        "Security audit"
      ],
      notIncluded: [
        "24/7 monitoring",
        "Advanced analytics"
      ],
      popular: true,
      color: "green"
    },
    {
      name: "Enterprise Solution",
      description: "Untuk project besar dengan requirement kompleks",
      price: {
        project: 75000000,
        monthly: 45000000
      },
      duration: "8-16 minggu",
      features: [
        "3+ Developer team",
        "Enterprise architecture",
        "Custom integrations",
        "Microservices setup",
        "Advanced security",
        "Unlimited revisions",
        "6 bulan support",
        "Technical documentation",
        "Performance monitoring",
        "Load testing",
        "DevOps setup",
        "24/7 monitoring",
        "Priority support",
        "Dedicated project manager"
      ],
      notIncluded: [],
      popular: false,
      color: "purple"
    }
  ];

  const defaultComparisonData = [
    {
      feature: "Kualitas Code",
      ZkTech: "Senior developers, code review ketat",
      ai: "Inconsistent, butuh review manual",
      freelancer: "Tergantung skill individual"
    },
    {
      feature: "Timeline",
      ZkTech: "Realistic timeline, selalu on-time",
      ai: "Cepat tapi sering butuh revisi",
      freelancer: "Sering delay, tidak predictable"
    },
    {
      feature: "Komunikasi",
      ZkTech: "Daily updates, clear communication",
      ai: "No communication",
      freelancer: "Limited, timezone issues"
    },
    {
      feature: "Support",
      ZkTech: "3-6 bulan warranty + ongoing support",
      ai: "No support",
      freelancer: "Limited atau tidak ada"
    },
    {
      feature: "Scalability",
      ZkTech: "Built for growth, enterprise-ready",
      ai: "Basic, tidak scalable",
      freelancer: "Tergantung experience"
    },
    {
      feature: "Security",
      ZkTech: "Enterprise-grade security",
      ai: "Basic security, potential vulnerabilities",
      freelancer: "Often overlooked"
    }
  ];

  const defaultAdditionalServices = [
    {
      name: "Code Audit & Review",
      price: "5.000.000",
      duration: "1-2 minggu",
      description: "Comprehensive code review dengan recommendations"
    },
    {
      name: "Performance Optimization",
      price: "8.000.000",
      duration: "2-3 minggu",
      description: "Speed optimization dan performance tuning"
    },
    {
      name: "Security Audit",
      price: "10.000.000",
      duration: "1-2 minggu",
      description: "Security assessment dan vulnerability fixes"
    },
    {
      name: "Legacy Code Modernization",
      price: "15.000.000+",
      duration: "4-8 minggu",
      description: "Upgrade old codebase ke teknologi modern"
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getColorClasses = (color: string, popular: boolean = false) => {
    if (popular) {
      return {
        border: 'border-green-500',
        bg: 'bg-green-50',
        button: 'bg-green-600 hover:bg-green-700',
        badge: 'bg-green-500'
      };
    }
    
    const colors = {
      blue: {
        border: 'border-blue-200',
        bg: 'bg-blue-50',
        button: 'bg-blue-600 hover:bg-blue-700',
        badge: 'bg-blue-500'
      },
      green: {
        border: 'border-green-200',
        bg: 'bg-green-50',
        button: 'bg-green-600 hover:bg-green-700',
        badge: 'bg-green-500'
      },
      purple: {
        border: 'border-purple-200',
        bg: 'bg-purple-50',
        button: 'bg-purple-600 hover:bg-purple-700',
        badge: 'bg-purple-500'
      }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Harga <span className="text-blue-600">Transparan</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Investasi yang tepat untuk solusi teknologi berkualitas tinggi. 
              Tidak ada biaya tersembunyi, hanya value yang jelas.
            </p>
          </div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setBillingCycle('project')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === 'project'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Per Project
              </button>
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dedicated Monthly
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8">
            {(pricingPlans || defaultPricingPlans).map((plan, index) => {
              const colors = getColorClasses(plan.color, plan.popular);
              const currentPrice = billingCycle === 'project' ? plan.price.project : plan.price.monthly;
              
              if (billingCycle === 'monthly' && plan.price.monthly === 0) {
                return null; // Hide plans that don't support monthly billing
              }

              return (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl shadow-lg border-2 ${colors.border} ${plan.popular ? 'scale-105' : ''} transition-transform hover:scale-105`}
                >
                  {plan.popular && (
                    <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 ${colors.badge} text-white px-6 py-2 rounded-full font-semibold text-sm`}>
                      Most Popular
                    </div>
                  )}

                  <div className={`${colors.bg} p-8 rounded-t-2xl`}>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    
                    <div className="mb-6">
                      <div className="text-4xl font-bold text-gray-900 mb-2">
                        {formatPrice(currentPrice)}
                        {billingCycle === 'monthly' && <span className="text-lg text-gray-600">/bulan</span>}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>{plan.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map((feature, idx) => (
                        <div key={idx} className="flex items-start opacity-50">
                          <X className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-500">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/hire"
                      className={`block w-full text-center py-4 px-6 rounded-lg font-semibold text-white transition-colors ${colors.button}`}
                    >
                      Pilih Paket Ini
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa zktechno Lebih Unggul?
            </h2>
            <p className="text-xl text-gray-600">
              Bandingkan value yang Anda dapatkan dengan alternatif lain
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Aspek</th>
                    <th className="px-6 py-4 text-center font-semibold text-green-600">
                      <div className="flex items-center justify-center">
                        <Award className="w-5 h-5 mr-2" />
                        zktechno
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-gray-600">AI Tools</th>
                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Freelancer</th>
                  </tr>
                </thead>
                <tbody>
                  {(comparisonData || defaultComparisonData).map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <Check className="w-5 h-5 text-green-500 mr-2" />
                          <span className="text-green-700 font-medium">{row.zktechno}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600">{row.ai}</td>
                      <td className="px-6 py-4 text-center text-gray-600">{row.freelancer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Tambahan
            </h2>
            <p className="text-xl text-gray-600">
              Optimasi dan maintenance untuk project existing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {(additionalServices || defaultAdditionalServices).map((service, index) => (
              <div key={index} className="flex flex-col justify-between bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-2">Rp {service.price}</div>
                <div className="flex items-center text-gray-600 mb-4">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">{service.duration}</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">{service.description}</p>
                <Link
                  href="/hire"
                  className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Order Sekarang
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Apakah ada biaya tersembunyi?</h3>
              <p className="text-gray-600">Tidak ada biaya tersembunyi. Semua biaya sudah termasuk dalam paket yang dipilih. Jika ada tambahan scope, kami akan diskusikan terlebih dahulu.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Bagaimana sistem pembayaran?</h3>
              <p className="text-gray-600">Pembayaran dilakukan bertahap: 50% di awal, 30% di tengah project, dan 20% setelah selesai. Untuk dedicated monthly, pembayaran dilakukan di awal setiap bulan.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Apa yang terjadi jika project delay?</h3>
              <p className="text-gray-600">Kami berkomitmen pada timeline yang disepakati. Jika delay karena kesalahan kami, tidak ada biaya tambahan. Jika karena perubahan scope dari klien, akan ada adjustment timeline dan biaya.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Apakah bisa custom paket sesuai kebutuhan?</h3>
              <p className="text-gray-600">Tentu! Paket di atas adalah template umum. Kami bisa menyesuaikan paket sesuai dengan kebutuhan spesifik project Anda. Hubungi kami untuk konsultasi gratis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Memulai Project Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Dapatkan konsultasi gratis dan estimasi harga yang akurat untuk project Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/hire"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Hitung Estimasi Harga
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

export default PricingPage;