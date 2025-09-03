'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, CheckCircle, AlertCircle, Users, Calendar, Filter, Search, BarChart3, TrendingUp, Zap, Timer } from 'lucide-react';

interface ProjectProgress {
  id: number;
  projectName: string;
  clientName: string;
  status: 'queue' | 'in-progress' | 'review' | 'completed' | 'on-hold';
  progress: number;
  startDate: string;
  estimatedCompletion: string;
  actualCompletion?: string;
  queuePosition?: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  budget: string;
  assignedDeveloper: string;
  description: string;
  milestones: {
    name: string;
    completed: boolean;
    dueDate: string;
  }[];
  lastUpdate: string;
  nextMilestone?: string;
}

const ProgressPage = () => {
  const [projects, setProjects] = useState<ProjectProgress[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectProgress[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgressData = async () => {
      try {
        const response = await fetch('/progress.json');
        const data = await response.json();
        setProjects(data.projects || []);
        setFilteredProjects(data.projects || []);
      } catch (error) {
        console.error('Error fetching progress data:', error);
        // Fallback data jika file tidak ditemukan
        const fallbackData = [
          {
            id: 1,
            projectName: "E-commerce Platform Redesign",
            clientName: "TechMart Indonesia",
            status: "in-progress" as const,
            progress: 65,
            startDate: "2024-01-15",
            estimatedCompletion: "2024-03-15",
            priority: "high" as const,
            category: "Web Development",
            budget: "Rp 85.000.000",
            assignedDeveloper: "Ahmad Rizki",
            description: "Redesign dan optimasi platform e-commerce dengan fitur AI recommendation",
            milestones: [
              { name: "UI/UX Design", completed: true, dueDate: "2024-01-30" },
              { name: "Frontend Development", completed: true, dueDate: "2024-02-15" },
              { name: "Backend Integration", completed: false, dueDate: "2024-02-28" },
              { name: "Testing & Deployment", completed: false, dueDate: "2024-03-10" }
            ],
            lastUpdate: "2024-02-10",
            nextMilestone: "Backend Integration"
          }
        ];
        setProjects(fallbackData);
        setFilteredProjects(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchProgressData();
  }, []);

  useEffect(() => {
    let filtered = projects;

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(project => project.status === selectedStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.clientName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  }, [projects, selectedStatus, searchTerm]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'queue': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'review': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'on-hold': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'queue': return <Clock className="w-4 h-4" />;
      case 'in-progress': return <Zap className="w-4 h-4" />;
      case 'review': return <AlertCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'on-hold': return <Timer className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const statusOptions = [
    { value: 'all', label: 'Semua Status' },
    { value: 'queue', label: 'Dalam Antrian' },
    { value: 'in-progress', label: 'Sedang Dikerjakan' },
    { value: 'review', label: 'Review' },
    { value: 'completed', label: 'Selesai' },
    { value: 'on-hold', label: 'Ditunda' }
  ];

  const getProjectStats = () => {
    const stats = {
      total: projects.length,
      queue: projects.filter(p => p.status === 'queue').length,
      inProgress: projects.filter(p => p.status === 'in-progress').length,
      completed: projects.filter(p => p.status === 'completed').length
    };
    return stats;
  };

  const stats = getProjectStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h1>
          <p className="text-gray-600">Monitor status dan progress proyek yang sedang berjalan</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Proyek</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Clock className="w-6 h-6 text-gray-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Dalam Antrian</p>
                <p className="text-2xl font-bold text-gray-900">{stats.queue}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Sedang Dikerjakan</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inProgress}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Selesai</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari proyek atau klien..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="md:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                >
                  {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.projectName}</h3>
                    <p className="text-sm text-gray-600">{project.clientName}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(project.priority)}`} title={`Priority: ${project.priority}`}></div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      <span className="ml-1 capitalize">{project.status.replace('-', ' ')}</span>
                    </span>
                    <Link
                      href={`/project-detail/${project.id}`}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Detail →
                    </Link>
                  </div>
                </div>

                {/* Progress Bar */}
                {project.status !== 'queue' && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Queue Position */}
                {project.status === 'queue' && project.queuePosition && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      <span>Posisi antrian: #{project.queuePosition}</span>
                    </div>
                  </div>
                )}

                {/* Project Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Mulai: {formatDate(project.startDate)}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    <span>Target selesai: {formatDate(project.estimatedCompletion)}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Developer:</span> {project.assignedDeveloper}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Budget:</span> {project.budget}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-700 mb-4">{project.description}</p>

                {/* Milestones */}
                {project.milestones && project.milestones.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Milestones</h4>
                    <div className="space-y-2">
                      {project.milestones.map((milestone, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <div className={`w-4 h-4 rounded-full mr-3 flex items-center justify-center ${
                            milestone.completed ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            {milestone.completed && <CheckCircle className="w-3 h-3 text-white" />}
                          </div>
                          <span className={milestone.completed ? 'text-gray-900' : 'text-gray-600'}>
                            {milestone.name}
                          </span>
                          <span className="ml-auto text-xs text-gray-500">
                            {formatDate(milestone.dueDate)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Last Update */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    Update terakhir: {formatDate(project.lastUpdate)}
                  </p>
                  {project.nextMilestone && (
                    <p className="text-xs text-blue-600 mt-1">
                      Milestone selanjutnya: {project.nextMilestone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
              <BarChart3 className="w-full h-full" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada proyek ditemukan</h3>
            <p className="text-gray-600">Coba ubah filter atau kata kunci pencarian Anda.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressPage;