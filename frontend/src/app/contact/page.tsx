'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Users, CheckCircle, AlertCircle, Calendar, Globe, Headphones } from 'lucide-react';
import Link from 'next/link';

interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  businessHours: string;
  responseTime: string;
}

interface FormOptions {
  projectTypes: string[];
  budgetRanges: string[];
  timelines: string[];
  priorities: string[];
}

interface SocialMedia {
  platform: string;
  url: string;
  icon: string;
}

interface OfficeLocation {
  city: string;
  address: string;
  phone: string;
  type: string;
}

interface ContactData {
  contactInfo: ContactInfo;
  formOptions: FormOptions;
  socialMedia: SocialMedia[];
  officeLocations: OfficeLocation[];
}

const ContactPage: React.FC = () => {
  const [contactData, setContactData] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
    preferredContact: 'email'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await fetch('/contact.json');
        const data = await response.json();
        setContactData(data);
      } catch (error) {
        console.error('Error fetching contact data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: '',
        budget: '',
        timeline: '',
        message: '',
        preferredContact: 'email'
      });
    }, 2000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@zktechno.id",
      description: "Kirim email untuk inquiry detail",
      action: "mailto:hello@zktechno.id",
      color: "blue"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+62 812-3456-7890",
      description: "Chat langsung untuk konsultasi cepat",
      action: "https://wa.me/6281234567890",
      color: "green"
    },
    {
      icon: MessageCircle,
      title: "Telegram",
      value: "@zktechno_support",
      description: "Alternative chat platform",
      action: "https://t.me/zktechno_support",
      color: "blue"
    },
    {
      icon: Phone,
      title: "Telepon",
      value: "+62 21-5555-0123",
      description: "Hubungi untuk diskusi mendalam",
      action: "tel:+622155550123",
      color: "gray"
    }
  ];

  const officeInfo = [
    {
      city: "Jakarta",
      address: "Jl. Sudirman No. 123, Jakarta Pusat 10220",
      phone: "+62 21-5555-0123",
      hours: "Senin - Jumat: 09:00 - 18:00"
    },
    {
      city: "Bandung",
      address: "Jl. Dago No. 456, Bandung 40135",
      phone: "+62 22-8888-0456",
      hours: "Senin - Jumat: 09:00 - 17:00"
    },
    {
      city: "Surabaya",
      address: "Jl. Pemuda No. 789, Surabaya 60271",
      phone: "+62 31-7777-0789",
      hours: "Senin - Jumat: 09:00 - 17:00"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading contact...</p>
        </div>
      </div>
    );
  }

  if (!contactData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading contact data</p>
        </div>
      </div>
    );
  }

  const { contactInfo, formOptions, socialMedia, officeLocations } = contactData;

  const defaultProjectTypes = [
    "Web Development",
    "Mobile App Development",
    "API & Backend Development",
    "E-commerce Platform",
    "Enterprise System",
    "Legacy System Modernization",
    "Code Review & Optimization",
    "Technical Consultation",
    "Other"
  ];

  const defaultBudgetRanges = [
    "< Rp 25.000.000",
    "Rp 25.000.000 - Rp 50.000.000",
    "Rp 50.000.000 - Rp 100.000.000",
    "Rp 100.000.000 - Rp 200.000.000",
    "> Rp 200.000.000",
    "Belum ditentukan"
  ];

  const defaultTimelines = [
    "ASAP (< 2 minggu)",
    "1-2 bulan",
    "2-4 bulan",
    "4-6 bulan",
    "> 6 bulan",
    "Flexible"
  ];

  const projectTypes = formOptions?.projectTypes || defaultProjectTypes;
  const budgetRanges = formOptions?.budgetRanges || defaultBudgetRanges;
  const timelines = formOptions?.timelines || defaultTimelines;

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 border-blue-200 hover:bg-blue-200',
      green: 'bg-green-100 text-green-600 border-green-200 hover:bg-green-200',
      gray: 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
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
              Hubungi <span className="text-blue-600">Kami</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Siap membantu mewujudkan project teknologi impian Anda. 
              Konsultasi gratis, estimasi akurat, solusi terpercaya.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Methods */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cara Tercepat Menghubungi Kami
            </h2>
            <p className="text-xl text-gray-600">
              Pilih metode komunikasi yang paling nyaman untuk Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href={`mailto:${contactInfo.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-xl border-2 transition-all hover:scale-105 bg-blue-100 text-blue-600 border-blue-200 hover:bg-blue-200"
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <Mail className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <div className="font-semibold mb-2">{contactInfo.email}</div>
                <p className="text-sm opacity-80">Kirim email untuk inquiry detail</p>
              </div>
            </a>
            
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-xl border-2 transition-all hover:scale-105 bg-green-100 text-green-600 border-green-200 hover:bg-green-200"
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <MessageCircle className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                <div className="font-semibold mb-2">{contactInfo.whatsapp}</div>
                <p className="text-sm opacity-80">Chat langsung untuk konsultasi cepat</p>
              </div>
            </a>
            
            <a
              href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`}
              className="block p-6 rounded-xl border-2 transition-all hover:scale-105 bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <Phone className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold mb-2">Telepon</h3>
                <div className="font-semibold mb-2">{contactInfo.phone}</div>
                <p className="text-sm opacity-80">Hubungi untuk diskusi mendalam</p>
              </div>
            </a>
            
            <div className="block p-6 rounded-xl border-2 bg-purple-100 text-purple-600 border-purple-200">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <MapPin className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold mb-2">Alamat</h3>
                <div className="font-semibold mb-2 text-sm">{contactInfo.address}</div>
                <p className="text-sm opacity-80">{contactInfo.businessHours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Kirim Pesan Kepada Kami
              </h2>
              <p className="text-gray-600 mb-8">
                Isi form di bawah ini dengan detail project Anda. Tim kami akan merespons dalam 24 jam.
              </p>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-green-700 font-medium">
                      Pesan berhasil dikirim! Kami akan menghubungi Anda segera.
                    </span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+62 812-3456-7890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Perusahaan
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="PT. Technology Solutions"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jenis Project *
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Pilih jenis project</option>
                    {projectTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih budget range</option>
                      {budgetRanges.map((range, index) => (
                        <option key={index} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih timeline</option>
                      {timelines.map((timeline, index) => (
                        <option key={index} value={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deskripsi Project *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ceritakan detail project Anda, fitur yang dibutuhkan, target user, dll..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Contact Method
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {['email', 'whatsapp', 'phone'].map((method) => (
                      <label key={method} className="flex items-center">
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={formData.preferredContact === method}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <span className="capitalize">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Office Locations */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Lokasi Kantor
                </h3>
                <div className="space-y-6">
                  {officeLocations.map((office, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-6">
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{office.city}</h4>
                      <div className="space-y-2 text-gray-600">
                        <div className="flex items-start">
                          <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{office.address}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-5 h-5 mr-2 flex-shrink-0" />
                          <span>{office.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-5 h-5 mr-2 flex-shrink-0" />
                          <span>{office.type}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-blue-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Response Time
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MessageCircle className="w-6 h-6 text-blue-600 mr-3" />
                    <div>
                      <div className="font-semibold text-gray-900">WhatsApp/Telegram</div>
                      <div className="text-gray-600">Respon dalam 1-2 jam</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 text-blue-600 mr-3" />
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">{contactInfo.responseTime}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-6 h-6 text-blue-600 mr-3" />
                    <div>
                      <div className="font-semibold text-gray-900">Konsultasi</div>
                      <div className="text-gray-600">Meeting dalam 2-3 hari</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="bg-gray-100 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Pertanyaan Umum
                </h3>
                <div className="space-y-3">
                  <Link href="/faq" className="block text-blue-600 hover:text-blue-800 font-medium">
                    → Berapa lama pengerjaan project?
                  </Link>
                  <Link href="/faq" className="block text-blue-600 hover:text-blue-800 font-medium">
                    → Bagaimana sistem pembayaran?
                  </Link>
                  <Link href="/faq" className="block text-blue-600 hover:text-blue-800 font-medium">
                    → Apakah ada garansi?
                  </Link>
                  <Link href="/faq" className="block text-blue-600 hover:text-blue-800 font-medium">
                    → Lihat semua FAQ
                  </Link>
                </div>
              </div>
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
            Jangan ragu untuk menghubungi kami. Konsultasi gratis, 
            estimasi akurat, dan solusi terbaik menanti Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat WhatsApp
            </a>
            <Link
              href="/hire"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Mulai Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;