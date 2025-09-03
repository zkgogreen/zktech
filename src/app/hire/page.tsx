'use client';

import React, { useState, useEffect } from 'react';
import { Calculator, Clock, DollarSign, User, FileText, Code, Smartphone, Server, Bug, Search, CheckCircle, ArrowRight } from 'lucide-react';

const HirePage: React.FC = () => {
  const [formData, setFormData] = useState({
    projectName: '',
    projectDescription: '',
    serviceType: '',
    techStack: '',
    projectDuration: '',
    workModel: '',
    budget: '',
    urgency: '',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientCompany: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [estimatedDuration, setEstimatedDuration] = useState('');

  const serviceTypes = [
    { value: 'web-development', label: 'Web Development', basePrice: 15000000, baseDuration: '4-8 minggu' },
    { value: 'mobile-apps', label: 'Mobile Apps', basePrice: 25000000, baseDuration: '6-12 minggu' },
    { value: 'api-backend', label: 'API & Backend', basePrice: 12000000, baseDuration: '3-6 minggu' },
    { value: 'debugging', label: 'Debugging & Fixing', basePrice: 2500000, baseDuration: '1-3 minggu' },
    { value: 'code-review', label: 'Code Review & Optimization', basePrice: 5000000, baseDuration: '1-2 minggu' }
  ];

  const workModels = [
    { value: 'per-project', label: 'Per Project', multiplier: 1 },
    { value: 'per-hour', label: 'Per Jam (Rp 200.000/jam)', multiplier: 0.8 },
    { value: 'dedicated', label: 'Dedicated Developer', multiplier: 1.5 }
  ];

  const urgencyLevels = [
    { value: 'normal', label: 'Normal (Standard timeline)', multiplier: 1 },
    { value: 'urgent', label: 'Urgent (50% lebih cepat)', multiplier: 1.5 },
    { value: 'emergency', label: 'Emergency (Rush job)', multiplier: 2 }
  ];

  const complexityFactors = [
    { value: 'simple', label: 'Simple (Basic features)', multiplier: 0.8 },
    { value: 'medium', label: 'Medium (Standard features)', multiplier: 1 },
    { value: 'complex', label: 'Complex (Advanced features)', multiplier: 1.5 },
    { value: 'enterprise', label: 'Enterprise (Full-scale solution)', multiplier: 2 }
  ];

  // Calculate estimated price
  useEffect(() => {
    const selectedService = serviceTypes.find(s => s.value === formData.serviceType);
    const selectedWorkModel = workModels.find(w => w.value === formData.workModel);
    const selectedUrgency = urgencyLevels.find(u => u.value === formData.urgency);
    
    if (selectedService && selectedWorkModel && selectedUrgency) {
      let basePrice = selectedService.basePrice;
      let price = basePrice * selectedWorkModel.multiplier * selectedUrgency.multiplier;
      
      // Add complexity factor based on description length and keywords
      const description = formData.projectDescription.toLowerCase();
      let complexityMultiplier = 1;
      
      if (description.includes('enterprise') || description.includes('scalable') || description.includes('microservice')) {
        complexityMultiplier = 2;
      } else if (description.includes('integration') || description.includes('api') || description.includes('database')) {
        complexityMultiplier = 1.5;
      } else if (description.length > 200) {
        complexityMultiplier = 1.3;
      }
      
      price *= complexityMultiplier;
      setEstimatedPrice(Math.round(price));
      setEstimatedDuration(selectedService.baseDuration);
    }
  }, [formData.serviceType, formData.workModel, formData.urgency, formData.projectDescription]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    alert('Terima kasih! Kami akan menghubungi Anda dalam 24 jam untuk diskusi lebih lanjut.');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Hire a <span className="text-blue-600">Professional Developer</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Ceritakan kebutuhan project Anda dan dapatkan estimasi harga serta timeline yang akurat
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Detail Project Anda</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">Informasi Project</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Project *
                    </label>
                    <input
                      type="text"
                      name="projectName"
                      value={formData.projectName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Contoh: E-commerce Website untuk Fashion"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deskripsi Project *
                    </label>
                    <textarea
                      name="projectDescription"
                      value={formData.projectDescription}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Jelaskan secara detail apa yang Anda butuhkan, fitur-fitur yang diinginkan, target user, dll."
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Layanan *
                      </label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Pilih jenis layanan</option>
                        {serviceTypes.map(service => (
                          <option key={service.value} value={service.value}>
                            {service.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tech Stack (Opsional)
                      </label>
                      <input
                        type="text"
                        name="techStack"
                        value={formData.techStack}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Contoh: React, Node.js, PostgreSQL"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Model Kerja *
                      </label>
                      <select
                        name="workModel"
                        value={formData.workModel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Pilih model kerja</option>
                        {workModels.map(model => (
                          <option key={model.value} value={model.value}>
                            {model.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tingkat Urgency *
                      </label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Pilih tingkat urgency</option>
                        {urgencyLevels.map(level => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Client Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">Informasi Kontak</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="clientName"
                        value={formData.clientName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="clientEmail"
                        value={formData.clientEmail}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="clientPhone"
                        value={formData.clientPhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="08xxxxxxxxxx"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Perusahaan (Opsional)
                      </label>
                      <input
                        type="text"
                        name="clientCompany"
                        value={formData.clientCompany}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  Submit Project Request
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          {/* Price Estimation Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 sticky top-8">
              <div className="flex items-center mb-6">
                <Calculator className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Estimasi Harga</h3>
              </div>

              {estimatedPrice > 0 ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {formatPrice(estimatedPrice)}
                      </div>
                      <div className="text-gray-600">Estimasi Total</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-gray-500 mr-2" />
                        <span className="text-gray-700">Durasi</span>
                      </div>
                      <span className="font-semibold">{estimatedDuration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-gray-700">Garansi</span>
                      </div>
                      <span className="font-semibold">3 Bulan</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="w-5 h-5 text-purple-500 mr-2" />
                        <span className="text-gray-700">Support</span>
                      </div>
                      <span className="font-semibold">24/7</span>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Catatan:</strong> Ini adalah estimasi awal. Harga final akan ditentukan setelah konsultasi detail dengan tim kami.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500">
                  <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Isi form untuk melihat estimasi harga</p>
                </div>
              )}
            </div>

            {/* Process Steps */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Proses Selanjutnya</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Konsultasi Gratis</h4>
                    <p className="text-gray-600 text-sm">Tim kami akan menghubungi Anda dalam 24 jam</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Proposal Detail</h4>
                    <p className="text-gray-600 text-sm">Kami akan menyiapkan proposal lengkap dengan timeline</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Mulai Development</h4>
                    <p className="text-gray-600 text-sm">Setelah agreement, kami langsung mulai mengerjakan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HirePage;