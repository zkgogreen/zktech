'use client';

import React from 'react';
import { Users, Target, Heart, Award, Code, Zap, MessageCircle, CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-blue-600">zktechno</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Kami adalah tim developer profesional yang berkomitmen memberikan solusi coding terbaik, 
              lebih personal dan berkualitas dibanding AI.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Mengapa zktechno Ada?
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Di era AI yang semakin canggih, banyak yang beranggapan bahwa coding bisa sepenuhnya 
                  diotomatisasi. Namun kami percaya bahwa <strong>sentuhan manusia</strong> tetap tak tergantikan 
                  dalam menciptakan solusi yang benar-benar berkualitas.
                </p>
                <p>
                  zktechno lahir dari pengalaman kami sebagai developer profesional yang melihat 
                  gap antara ekspektasi klien dengan hasil yang diberikan oleh tools AI atau 
                  freelancer tidak berpengalaman.
                </p>
                <p>
                  Kami hadir untuk memberikan <strong>solusi coding yang lebih manusiawi</strong> - 
                  dengan komunikasi yang jelas, pemahaman mendalam terhadap kebutuhan bisnis, 
                  dan kualitas code yang maintainable untuk jangka panjang.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-200 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
                  <div className="text-gray-700">Tahun Pengalaman</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">100+</div>
                  <div className="text-gray-700">Project Selesai</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
                  <div className="text-gray-700">Client Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                  <div className="text-gray-700">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visi & Misi Kami
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Visi</h3>
              <p className="text-lg text-gray-600 text-center">
                Menjadi platform coding service terdepan yang menggabungkan keahlian manusia 
                dengan efisiensi teknologi, memberikan solusi yang tidak hanya berfungsi 
                tetapi juga bermakna bagi bisnis klien.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Misi</h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span>Memberikan solusi coding berkualitas tinggi dengan pendekatan personal</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span>Membangun hubungan jangka panjang dengan klien melalui komunikasi yang jelas</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span>Mengembangkan solusi yang scalable dan maintainable</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span>Membuktikan bahwa sentuhan manusia tetap superior dalam software development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tim Developer Profesional
            </h2>
            <p className="text-xl text-gray-600">
              Kenali para ahli di balik setiap project berkualitas tinggi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">AR</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ahmad Rizki</h3>
              <p className="text-blue-600 font-semibold mb-3">Senior Full-Stack Developer</p>
              <p className="text-gray-600 text-sm mb-4">
                Spesialis React, Node.js, dan Python. 7+ tahun pengalaman dalam membangun 
                aplikasi web scalable untuk startup dan enterprise.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">React</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Node.js</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Python</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">SD</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sari Dewi</h3>
              <p className="text-green-600 font-semibold mb-3">Mobile App Specialist</p>
              <p className="text-gray-600 text-sm mb-4">
                Expert dalam React Native dan Flutter. Telah mengembangkan 50+ aplikasi mobile 
                dengan rating tinggi di App Store dan Play Store.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">React Native</span>
                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs">Flutter</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Swift</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-24 h-24 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">BS</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Budi Santoso</h3>
              <p className="text-purple-600 font-semibold mb-3">Backend & DevOps Engineer</p>
              <p className="text-gray-600 text-sm mb-4">
                Ahli dalam arsitektur microservices, cloud infrastructure, dan API development. 
                Berpengalaman dengan AWS, Docker, dan Kubernetes.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">AWS</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Docker</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Go</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">MP</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Maya Putri</h3>
              <p className="text-orange-600 font-semibold mb-3">UI/UX & Frontend Developer</p>
              <p className="text-gray-600 text-sm mb-4">
                Designer sekaligus developer yang memahami user experience. Spesialis dalam 
                menciptakan interface yang beautiful dan functional.
              </p>
              <div className="flex justify-center space-x-2">
                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs">Figma</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Vue.js</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Tailwind</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mengapa Memilih zktechno?
            </h2>
            <p className="text-xl text-blue-100">
              Perbedaan yang membuat kami unggul dari kompetitor
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Kualitas Terjamin</h3>
              <p className="text-blue-100">
                Setiap line code di-review oleh senior developer. Quality assurance yang ketat 
                memastikan hasil terbaik untuk project Anda.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Komunikasi Transparan</h3>
              <p className="text-blue-100">
                Update progress harian, dokumentasi lengkap, dan komunikasi yang mudah dipahami. 
                Tidak ada technical jargon yang membingungkan.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Solusi Jangka Panjang</h3>
              <p className="text-blue-100">
                Kami tidak hanya coding, tapi juga memberikan konsultasi untuk scalability 
                dan maintenance. Investasi yang berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;