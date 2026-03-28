'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Search, Clock, DollarSign, Users, Shield, Code, MessageCircle, Award, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface FAQ {
  id: number;
  category: string;
  question: string;
  answer: string;
}

interface FAQData {
  faqs: FAQ[];
}

const FAQPage: React.FC = () => {
  const [faqData, setFAQData] = useState<FAQData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState<number[]>([]);

  useEffect(() => {
    const fetchFAQData = async () => {
      try {
        const response = await fetch('/faq.json');
        const data = await response.json();
        setFAQData(data);
      } catch (error) {
        console.error('Error fetching FAQ data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading FAQ...</p>
        </div>
      </div>
    );
  }

  if (!faqData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading FAQ data</p>
        </div>
      </div>
    );
  }

  const categories = [
    { id: 'all', label: 'Semua', icon: HelpCircle },
    { id: 'pricing', label: 'Harga & Pembayaran', icon: DollarSign },
    { id: 'timeline', label: 'Timeline & Proses', icon: Clock },
    { id: 'technical', label: 'Teknis & Development', icon: Code },
    { id: 'support', label: 'Support & Komunikasi', icon: MessageCircle },
    { id: 'guarantee', label: 'Garansi & Kualitas', icon: Shield }
  ];

  const defaultFAQs = faqData?.faqs || [
    {
      id: 1,
      category: 'pricing',
      question: "Berapa biaya untuk mengembangkan website/aplikasi?",
      answer: "Biaya bervariasi tergantung kompleksitas project. Untuk website sederhana mulai dari Rp 15 juta, aplikasi mobile mulai dari Rp 35 juta, dan enterprise system mulai dari Rp 75 juta. Kami memberikan estimasi detail setelah konsultasi gratis untuk memahami kebutuhan spesifik Anda."
    },
    {
      id: 2,
      category: 'pricing',
      question: "Bagaimana sistem pembayaran yang diterapkan?",
      answer: "Kami menerapkan sistem pembayaran bertahap untuk meminimalkan risiko: 50% di awal project sebagai down payment, 30% saat milestone tengah tercapai, dan 20% sisanya setelah project selesai dan testing. Untuk dedicated developer monthly, pembayaran dilakukan di awal setiap bulan."
    },
    {
      id: 3,
      category: 'pricing',
      question: "Apakah ada biaya tersembunyi?",
      answer: "Tidak ada biaya tersembunyi sama sekali. Semua biaya sudah termasuk dalam quotation yang kami berikan. Jika ada perubahan scope atau penambahan fitur di tengah project, kami akan diskusikan dan sepakati biaya tambahan terlebih dahulu sebelum implementasi."
    },
    {
      id: 4,
      category: 'timeline',
      question: "Berapa lama waktu pengerjaan project?",
      answer: "Timeline bervariasi berdasarkan kompleksitas: Website sederhana 2-4 minggu, aplikasi mobile 4-8 minggu, sistem enterprise 8-16 minggu. Kami selalu memberikan timeline realistis dan berkomitmen untuk menepati jadwal yang telah disepakati."
    },
    {
      id: 5,
      category: 'timeline',
      question: "Bagaimana jika project mengalami delay?",
      answer: "Jika delay disebabkan oleh kesalahan dari tim kami, tidak ada biaya tambahan dan kami akan bekerja ekstra untuk mengejar keterlambatan. Jika delay karena perubahan requirement dari klien atau faktor eksternal, kami akan adjust timeline dan diskusikan implikasinya."
    },
    {
      id: 6,
      category: 'timeline',
      question: "Apakah bisa mempercepat timeline project?",
      answer: "Ya, kami bisa mempercepat timeline dengan menambah resource developer atau bekerja overtime. Namun ini akan mempengaruhi biaya project. Kami akan berikan opsi dan estimasi biaya tambahan untuk fast-track development."
    },
    {
      id: 7,
      category: 'technical',
      question: "Teknologi apa saja yang dikuasai tim zktechno?",
      answer: "Tim kami menguasai berbagai teknologi modern: Frontend (React, Next.js, Vue.js, Angular), Backend (Node.js, Python Django, PHP Laravel, Java Spring), Mobile (React Native, Flutter), Database (PostgreSQL, MySQL, MongoDB), Cloud (AWS, Google Cloud, Azure), dan DevOps tools."
    },
    {
      id: 8,
      category: 'technical',
      question: "Apakah source code akan diberikan kepada klien?",
      answer: "Ya, 100% source code menjadi milik klien setelah project selesai dan pembayaran lunas. Kami juga menyediakan dokumentasi lengkap, panduan deployment, dan knowledge transfer kepada tim internal klien jika diperlukan."
    },
    {
      id: 9,
      category: 'technical',
      question: "Bagaimana dengan keamanan data dan privacy?",
      answer: "Kami sangat serius dengan keamanan data. Semua tim menandatangani NDA, menggunakan secure development practices, implementasi encryption, regular security audit, dan compliance dengan standar keamanan industri. Data klien tidak akan pernah dibagikan kepada pihak ketiga."
    },
    {
      id: 10,
      category: 'support',
      question: "Apakah ada support setelah project selesai?",
      answer: "Ya, kami memberikan warranty support gratis selama 3-6 bulan (tergantung paket) untuk bug fixing dan minor adjustments. Setelah itu, tersedia paket maintenance bulanan untuk ongoing support, updates, dan feature enhancements."
    },
    {
      id: 11,
      category: 'support',
      question: "Bagaimana komunikasi selama project berlangsung?",
      answer: "Kami menggunakan multiple channel komunikasi: WhatsApp untuk update harian, email untuk dokumentasi formal, video call mingguan untuk review progress, dan project management tools untuk tracking tasks. Klien akan selalu update dengan progress terkini."
    },
    {
      id: 12,
      category: 'support',
      question: "Apakah bisa konsultasi gratis sebelum memulai project?",
      answer: "Tentu! Kami menyediakan konsultasi gratis untuk memahami kebutuhan Anda, memberikan saran teknis, estimasi timeline dan budget. Konsultasi bisa dilakukan via video call, meeting di kantor, atau bahkan site visit untuk project besar."
    },
    {
      id: 13,
      category: 'guarantee',
      question: "Apa garansi yang diberikan untuk project?",
      answer: "Kami memberikan garansi bug-free selama 3-6 bulan, garansi performance sesuai spesifikasi, dan garansi security implementation. Jika ada issue dalam periode garansi, kami akan fix tanpa biaya tambahan."
    },
    {
      id: 14,
      category: 'guarantee',
      question: "Bagaimana quality assurance yang diterapkan?",
      answer: "Kami menerapkan multi-layer QA: code review oleh senior developer, automated testing, manual testing, performance testing, security testing, dan user acceptance testing. Setiap deliverable harus pass semua testing phase sebelum diserahkan ke klien."
    },
    {
      id: 15,
      category: 'guarantee',
      question: "Apa yang membedakan zktechno dengan kompetitor?",
      answer: "Keunggulan kami: tim senior developers dengan 5+ tahun pengalaman, track record 98% project success rate, komunikasi transparan, on-time delivery guarantee, competitive pricing, comprehensive warranty, dan focus pada long-term partnership dengan klien."
    },
    {
      id: 16,
      category: 'technical',
      question: "Apakah bisa handle project dengan teknologi spesifik yang kami butuhkan?",
      answer: "Tim kami sangat adaptable dengan teknologi baru. Jika ada teknologi spesifik yang belum kami kuasai, kami akan learning phase terlebih dahulu atau bring specialist untuk project tersebut. Kami selalu honest tentang capability kami."
    },
    {
      id: 17,
      category: 'pricing',
      question: "Apakah ada diskon untuk project besar atau long-term?",
      answer: "Ya, kami memberikan special pricing untuk: project dengan budget > Rp 100 juta, kontrak dedicated developer > 6 bulan, multiple projects dari klien yang sama, atau partnership jangka panjang. Diskusikan dengan tim sales kami untuk penawaran terbaik."
    },
    {
      id: 18,
      category: 'timeline',
      question: "Bagaimana proses development yang diterapkan?",
      answer: "Kami menggunakan Agile methodology dengan sprint 2 minggu. Proses: requirement gathering → design & prototyping → development sprint → testing → review & feedback → deployment. Klien terlibat aktif dalam setiap phase untuk memastikan hasil sesuai ekspektasi."
    }
  ];

  const filteredFAQs = defaultFAQs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const openAll = () => {
    setOpenItems(filteredFAQs.map(faq => faq.id));
  };

  const closeAll = () => {
    setOpenItems([]);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Temukan jawaban untuk pertanyaan yang sering ditanyakan tentang layanan, 
              proses, dan kebijakan zktechno.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari pertanyaan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-4 py-3 rounded-full font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className="w-5 h-5 mr-2" />
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={openAll}
              className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium"
            >
              Buka Semua
            </button>
            <button
              onClick={closeAll}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
            >
              Tutup Semua
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Tidak ada FAQ yang ditemukan
              </h3>
              <p className="text-gray-500">
                Coba ubah kata kunci pencarian atau kategori filter
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => {
                const isOpen = openItems.includes(faq.id);
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </h3>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                      </div>
                    </button>
                    
                    {isOpen && (
                      <div className="px-6 pb-4">
                        <div className="border-t border-gray-200 pt-4">
                          <p className="text-gray-700 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Masih Ada Pertanyaan?
            </h2>
            <p className="text-xl text-gray-600">
              Tim support kami siap membantu Anda 24/7
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-4">Respon dalam 1-2 jam via WhatsApp</p>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
              >
                Chat Sekarang
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Konsultasi Gratis</h3>
              <p className="text-gray-600 mb-4">Meeting 30 menit untuk diskusi project</p>
              <Link
                href="/contact"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book Meeting
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600 mb-4">Tim technical expert siap membantu</p>
              <Link
                href="/contact"
                className="inline-block bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Hubungi Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sudah Siap Memulai Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Jangan biarkan pertanyaan menghentikan progress Anda. 
            Mari diskusikan project impian Anda sekarang!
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

export default FAQPage;