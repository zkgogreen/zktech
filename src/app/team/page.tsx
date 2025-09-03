'use client';

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  specialization: string[];
  experience: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  avatar: string;
  bio: string;
  projects: number;
  skills: string[];
}

interface TeamData {
  teamMembers: TeamMember[];
}

const defaultTeamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ahmad Rizki",
    role: "Lead Full Stack Developer",
    specialization: ["React", "Node.js", "Python", "AWS"],
    experience: "6 tahun",
    location: "Jakarta, Indonesia",
    email: "ahmad.rizki@company.com",
    github: "https://github.com/ahmadrizki",
    linkedin: "https://linkedin.com/in/ahmadrizki",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    bio: "Passionate full-stack developer dengan pengalaman membangun aplikasi web scalable. Ahli dalam React ecosystem dan cloud architecture.",
    projects: 45,
    skills: ["React", "Next.js", "Node.js", "Python", "Django", "AWS", "Docker", "PostgreSQL"]
  },
  {
    id: 2,
    name: "Sari Dewi",
    role: "Frontend Developer",
    specialization: ["React", "Vue.js", "TypeScript", "UI/UX"],
    experience: "4 tahun",
    location: "Bandung, Indonesia",
    email: "sari.dewi@company.com",
    github: "https://github.com/saridewi",
    linkedin: "https://linkedin.com/in/saridewi",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    bio: "Frontend developer yang fokus pada user experience dan performance optimization. Berpengalaman dalam membangun interface yang responsive dan accessible.",
    projects: 32,
    skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Figma", "Jest", "Cypress", "Webpack"]
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Backend Developer",
    specialization: ["Java", "Spring Boot", "Microservices", "Database"],
    experience: "5 tahun",
    location: "Surabaya, Indonesia",
    email: "budi.santoso@company.com",
    github: "https://github.com/budisantoso",
    linkedin: "https://linkedin.com/in/budisantoso",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    bio: "Backend engineer dengan expertise dalam arsitektur microservices dan database optimization. Berpengalaman membangun sistem yang robust dan scalable.",
    projects: 38,
    skills: ["Java", "Spring Boot", "PostgreSQL", "MongoDB", "Redis", "Kafka", "Kubernetes", "Jenkins"]
  },
  {
    id: 4,
    name: "Maya Putri",
    role: "DevOps Engineer",
    specialization: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    experience: "4 tahun",
    location: "Yogyakarta, Indonesia",
    email: "maya.putri@company.com",
    github: "https://github.com/mayaputri",
    linkedin: "https://linkedin.com/in/mayaputri",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    bio: "DevOps engineer yang ahli dalam cloud infrastructure dan automation. Fokus pada reliability, security, dan performance optimization.",
    projects: 28,
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins", "Prometheus", "Grafana", "Linux"]
  }
];

export default function TeamPage() {
  const [teamData, setTeamData] = useState<TeamData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await fetch('/team.json');
        const data = await response.json();
        setTeamData(data);
      } catch (error) {
        console.error('Error fetching team data:', error);
        // Use default data if fetch fails
        setTeamData({ teamMembers: defaultTeamMembers });
      } finally {
        setLoading(false);
      }
    };

    fetchTeamData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading team...</p>
        </div>
      </div>
    );
  }

  if (!teamData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading team data</p>
        </div>
      </div>
    );
  }

  const { teamMembers } = teamData;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Tim Development
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kenali tim developer profesional kami yang siap mengerjakan proyek-proyek challenging dengan teknologi terdepan.
            </p>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-8">
                {/* Profile Header */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="relative">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {member.location}
                    </div>
                    <div className="text-gray-600 text-sm">
                      Pengalaman: {member.experience} • {member.projects} proyek
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {member.bio}
                </p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Keahlian Utama</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialization */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Spesialisasi</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.specialization.map((spec, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Links */}
                <div className="flex space-x-4 pt-4 border-t border-gray-200">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span className="text-sm">Email</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Stats */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">4</div>
              <div className="text-blue-200">Developer Berpengalaman</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">143</div>
              <div className="text-blue-200">Total Proyek Selesai</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">19</div>
              <div className="text-blue-200">Tahun Pengalaman Gabungan</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-blue-200">Teknologi Dikuasai</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}