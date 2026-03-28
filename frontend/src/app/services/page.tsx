'use client';

import React, { useState, useEffect } from 'react';
import { Code, Smartphone, Server, Bug, Search, Clock, DollarSign, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  pricing: string;
  duration: string;
  color: string;
}

interface PricingModel {
  title: string;
  description: string;
  features: string[];
  bestFor: string;
}

interface ServicesData {
  services: Service[];
  pricingModels: PricingModel[];
}

const ServicesPage: React.FC = () => {
  const [servicesData, setServicesData] = useState<ServicesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
     const fetchServicesData = async () => {
       try {
         const response = await fetch('/services.json');
         const data = await response.json();
         setServicesData(data);
       } catch (error) {
         console.error('Error fetching services data:', error);
       } finally {
         setLoading(false);
       }
     };

     fetchServicesData();
   }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  if (!servicesData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading services data</p>
        </div>
      </div>
    );
  }

  const { services, pricingModels } = servicesData;

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      'Code': Code,
      'Smartphone': Smartphone,
      'Server': Server,
      'Bug': Bug,
      'Search': Search
    };
    const IconComponent = iconMap[iconName] || Code;
    return <IconComponent className="w-8 h-8" />;
  };





  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-500 text-blue-500 bg-blue-50 border-blue-200",
      green: "bg-green-500 text-green-500 bg-green-50 border-green-200",
      purple: "bg-purple-500 text-purple-500 bg-purple-50 border-purple-200",
      red: "bg-red-500 text-red-500 bg-red-50 border-red-200",
      orange: "bg-orange-500 text-orange-500 bg-orange-50 border-orange-200"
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
              Layanan <span className="text-blue-600">Professional</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Solusi coding lengkap untuk semua kebutuhan teknologi bisnis Anda. 
              Dari web development hingga mobile apps, kami siap membantu.
            </p>
            <Link 
              href="/hire" 
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Mulai Project Sekarang
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Daftar Layanan Kami
            </h2>
            <p className="text-xl text-gray-600">
              Pilih layanan yang sesuai dengan kebutuhan project Anda
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const colorClasses = getColorClasses(service.color).split(' ');
              return (
                <div key={index} className={`border-2 ${colorClasses[3]} rounded-2xl p-8 hover:shadow-lg transition-shadow`}>
                  <div className="flex items-start mb-6">
                    <div className={`w-16 h-16 ${colorClasses[2]} rounded-xl flex items-center justify-center mr-4`}>
                      <div className={`${colorClasses[1]}`}>
                        {typeof service.icon === 'string' ? getIconComponent(service.icon) : service.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                    <div>
                      <div className="flex items-center text-green-600 font-semibold mb-1">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {service.pricing}
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {service.duration}
                      </div>
                    </div>
                    <Link 
                      href="/hire" 
                      className={`${colorClasses[0]} text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity`}
                    >
                      Order Sekarang
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Models */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Model Harga Fleksibel
            </h2>
            <p className="text-xl text-gray-600">
              Pilih model pembayaran yang paling sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingModels.map((model, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{model.title}</h3>
                <p className="text-gray-600 mb-6">{model.description}</p>
                
                <div className="space-y-3 mb-6">
                  {model.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-4">
                    <strong>Cocok untuk:</strong> {model.bestFor}
                  </p>
                  <Link 
                    href="/hire" 
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Pilih Model Ini
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Layanan Kami?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600">
                Setiap project melalui testing ketat dan code review oleh senior developer
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">On-Time Delivery</h3>
              <p className="text-gray-600">
                Komitmen timeline yang realistis dan selalu tepat waktu dalam pengerjaan
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Server className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Scalable Solutions</h3>
              <p className="text-gray-600">
                Arsitektur yang dapat berkembang seiring pertumbuhan bisnis Anda
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transparent Pricing</h3>
              <p className="text-gray-600">
                Tidak ada biaya tersembunyi, estimasi yang akurat dan pembayaran fleksibel
              </p>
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
            Konsultasi gratis untuk menentukan solusi terbaik bagi kebutuhan teknologi Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/hire" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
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

export default ServicesPage;