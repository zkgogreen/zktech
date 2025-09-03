'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface ProjectDetail {
  id: string;
  title: string;
  client: string;
  status: 'in-progress' | 'queue' | 'review' | 'completed' | 'on-hold';
  progress: number;
  startDate: string;
  estimatedCompletion: string;
  actualCompletion?: string;
  budget: string;
  description: string;
  features: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedDeveloper: string;
  projectType: string;
  milestones: {
    id: string;
    title: string;
    description: string;
    status: 'completed' | 'in-progress' | 'pending';
    dueDate: string;
    completedDate?: string;
  }[];
  updates: {
    id: string;
    date: string;
    title: string;
    description: string;
    type: 'milestone' | 'update' | 'issue' | 'completion';
  }[];
  files: {
    id: string;
    name: string;
    type: 'design' | 'document' | 'code' | 'asset';
    url: string;
    uploadDate: string;
  }[];
  communications: {
    id: string;
    date: string;
    from: string;
    message: string;
    type: 'client' | 'developer' | 'system';
  }[];
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'updates' | 'files' | 'communications'>('overview');
  const [newMessage, setNewMessage] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    // Load project details
    const loadProjectDetail = async () => {
      try {
        // First try to load from a specific project detail JSON
        const response = await fetch(`/project-detail-${params.id}.json`);
        if (response.ok) {
          const data = await response.json();
          setProject(data);
        } else {
          // Fallback: load from progress.json and find matching project
          const progressResponse = await fetch('/progress.json');
          const progressData = await progressResponse.json();
          const foundProject = progressData.projects.find((p: any) => p.id === params.id);
          
          if (foundProject) {
            // Convert progress data to detailed format
            const detailedProject: ProjectDetail = {
              ...foundProject,
              updates: [
                {
                  id: '1',
                  date: '2024-01-15',
                  title: 'Proyek Dimulai',
                  description: 'Tim development telah memulai pengerjaan proyek',
                  type: 'milestone'
                },
                {
                  id: '2',
                  date: '2024-01-20',
                  title: 'Progress Update',
                  description: `Progress saat ini ${foundProject.progress}% selesai`,
                  type: 'update'
                }
              ],
              files: [
                {
                  id: '1',
                  name: 'Project Requirements.pdf',
                  type: 'document',
                  url: '#',
                  uploadDate: '2024-01-10'
                },
                {
                  id: '2',
                  name: 'UI Design Mockup.fig',
                  type: 'design',
                  url: '#',
                  uploadDate: '2024-01-12'
                }
              ],
              communications: [
                {
                  id: '1',
                  date: '2024-01-10',
                  from: 'System',
                  message: 'Proyek telah dibuat dan masuk dalam antrian development',
                  type: 'system'
                },
                {
                  id: '2',
                  date: '2024-01-15',
                  from: foundProject.assignedDeveloper,
                  message: 'Halo! Saya akan menjadi developer yang menangani proyek Anda. Mari kita diskusikan detail requirement.',
                  type: 'developer'
                }
              ]
            };
            setProject(detailedProject);
          } else {
            // Project not found
            setProject(null);
          }
        }
      } catch (error) {
        console.error('Error loading project:', error);
        setProject(null);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadProjectDetail();
    }
  }, [params.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'queue': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-purple-100 text-purple-800';
      case 'on-hold': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    
    setSendingMessage(true);
    
    // Simulate sending message
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newCommunication = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      from: 'Client',
      message: newMessage,
      type: 'client' as const
    };
    
    setProject(prev => prev ? {
      ...prev,
      communications: [...prev.communications, newCommunication]
    } : null);
    
    setNewMessage('');
    setSendingMessage(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat detail proyek...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Proyek Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-6">Proyek dengan ID tersebut tidak ditemukan dalam sistem.</p>
          <button
            onClick={() => router.push('/progress')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Kembali ke Progress
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
              <p className="text-gray-600 mt-1">Klien: {project.client}</p>
              <div className="flex items-center space-x-4 mt-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                  {project.status === 'in-progress' ? 'Sedang Dikerjakan' :
                   project.status === 'queue' ? 'Dalam Antrian' :
                   project.status === 'review' ? 'Review' :
                   project.status === 'completed' ? 'Selesai' : 'Ditunda'}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority === 'urgent' ? 'Mendesak' :
                   project.priority === 'high' ? 'Tinggi' :
                   project.priority === 'medium' ? 'Sedang' : 'Rendah'}
                </span>
              </div>
            </div>
            <button
              onClick={() => router.push('/progress')}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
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
        </motion.div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'milestones', label: 'Milestone' },
                { id: 'updates', label: 'Update' },
                { id: 'files', label: 'File' },
                { id: 'communications', label: 'Komunikasi' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Proyek</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Jenis Proyek:</span>
                      <p className="text-gray-900">{project.projectType}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Budget:</span>
                      <p className="text-gray-900">{project.budget}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Developer:</span>
                      <p className="text-gray-900">{project.assignedDeveloper}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Tanggal Mulai:</span>
                      <p className="text-gray-900">{new Date(project.startDate).toLocaleDateString('id-ID')}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Estimasi Selesai:</span>
                      <p className="text-gray-900">{new Date(project.estimatedCompletion).toLocaleDateString('id-ID')}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Deskripsi</h3>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-4">Fitur</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Milestones Tab */}
            {activeTab === 'milestones' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Milestone Proyek</h3>
                <div className="space-y-4">
                  {project.milestones.map((milestone, index) => (
                    <div key={milestone.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          milestone.status === 'completed' ? 'bg-green-100 text-green-600' :
                          milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                          'bg-gray-100 text-gray-400'
                        }`}>
                          {milestone.status === 'completed' ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="text-sm font-medium">{index + 1}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                        <p className="text-gray-600 text-sm mt-1">{milestone.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>Due: {new Date(milestone.dueDate).toLocaleDateString('id-ID')}</span>
                          {milestone.completedDate && (
                            <span>Selesai: {new Date(milestone.completedDate).toLocaleDateString('id-ID')}</span>
                          )}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                        milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {milestone.status === 'completed' ? 'Selesai' :
                         milestone.status === 'in-progress' ? 'Dikerjakan' : 'Pending'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Updates Tab */}
            {activeTab === 'updates' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Update Proyek</h3>
                <div className="space-y-4">
                  {project.updates.map(update => (
                    <div key={update.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900">{update.title}</h4>
                        <span className="text-sm text-gray-500">{new Date(update.date).toLocaleDateString('id-ID')}</span>
                      </div>
                      <p className="text-gray-600 mt-1">{update.description}</p>
                      <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${
                        update.type === 'milestone' ? 'bg-green-100 text-green-800' :
                        update.type === 'update' ? 'bg-blue-100 text-blue-800' :
                        update.type === 'issue' ? 'bg-red-100 text-red-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {update.type === 'milestone' ? 'Milestone' :
                         update.type === 'update' ? 'Update' :
                         update.type === 'issue' ? 'Issue' : 'Completion'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Files Tab */}
            {activeTab === 'files' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">File Proyek</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.files.map(file => (
                    <div key={file.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          file.type === 'design' ? 'bg-purple-100 text-purple-600' :
                          file.type === 'document' ? 'bg-blue-100 text-blue-600' :
                          file.type === 'code' ? 'bg-green-100 text-green-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{file.name}</h4>
                          <p className="text-gray-500 text-xs mt-1">
                            {file.type} • {new Date(file.uploadDate).toLocaleDateString('id-ID')}
                          </p>
                        </div>
                      </div>
                      <button className="w-full mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Communications Tab */}
            {activeTab === 'communications' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Komunikasi</h3>
                
                {/* Messages */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {project.communications.map(comm => (
                    <div key={comm.id} className={`flex ${comm.type === 'client' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        comm.type === 'client' ? 'bg-blue-600 text-white' :
                        comm.type === 'developer' ? 'bg-gray-200 text-gray-900' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium">{comm.from}</span>
                          <span className="text-xs opacity-75">{new Date(comm.date).toLocaleDateString('id-ID')}</span>
                        </div>
                        <p className="text-sm">{comm.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Send Message */}
                <div className="border-t pt-4">
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Tulis pesan..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim() || sendingMessage}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {sendingMessage ? 'Mengirim...' : 'Kirim'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}