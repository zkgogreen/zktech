'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { Project, Milestone, Communication, ProjectUpdate, api } from '@/lib/pocketbase';
import pb from '@/lib/pocketbase';

const ProjectDetailPage = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [updates, setUpdates] = useState<ProjectUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (isAuthenticated && projectId) {
      fetchProjectData();
    }
  }, [isAuthenticated, authLoading, router, projectId]);

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch project details
      const result = await api.projects.getById(projectId);
      if (result.status === 'success') {
        setProject(result.data);
      } else {
        throw new Error(result.message || 'Failed to fetch project');
      }

      // Fetch milestones
      const milestonesResult = await pb.collection('milestones').getList(1, 50, {
        filter: `project = "${projectId}"`,
        sort: 'order'
      });
      setMilestones(milestonesResult.items);

      // Fetch communications
      const communicationsResult = await pb.collection('communications').getList(1, 50, {
        filter: `project = "${projectId}"`,
        sort: '-created',
        expand: 'from_user'
      });
      setCommunications(communicationsResult.items);

      // Fetch project updates
      const updatesResult = await pb.collection('project_updates').getList(1, 50, {
        filter: `project = "${projectId}"`,
        sort: '-created',
        expand: 'created_by'
      });
      setUpdates(updatesResult.items);

    } catch (err: any) {
      console.error('Error fetching project data:', err);
      setError(err.message || 'Failed to fetch project data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'review':
        return 'bg-yellow-100 text-yellow-800';
      case 'planning':
        return 'bg-purple-100 text-purple-800';
      case 'on-hold':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
            <p className="text-red-600">Error: {error}</p>
          </div>
          <button 
            onClick={fetchProjectData}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors mr-4"
          >
            Try Again
          </button>
          <button 
            onClick={() => router.push('/projects')}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Project not found</p>
          <button 
            onClick={() => router.push('/projects')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <button
                  onClick={() => router.push('/projects')}
                  className="mr-4 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                  {project.status.replace('-', ' ').toUpperCase()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority.toUpperCase()} PRIORITY
                </span>
                <span className="text-gray-600">Client: {project.client}</span>
              </div>
              <p className="text-gray-600 max-w-3xl">{project.description}</p>
            </div>
            <div className="ml-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{project.progress}%</div>
                  <div className="text-sm text-gray-600 mb-4">Progress</div>
                  <div className="w-24 bg-gray-200 rounded-full h-3 mx-auto">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview' },
                { id: 'milestones', name: `Milestones (${milestones.length})` },
                { id: 'communications', name: `Communications (${communications.length})` },
                { id: 'updates', name: `Updates (${updates.length})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Project Details */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-500">Start Date</span>
                      <p className="font-medium">{formatDate(project.start_date)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Estimated Completion</span>
                      <p className="font-medium">{formatDate(project.estimated_completion)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Budget</span>
                      <p className="font-medium">{formatCurrency(project.budget)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Assigned Developer</span>
                      <p className="font-medium">{project.assigned_developer}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Project Type</span>
                      <p className="font-medium">{project.project_type?.replace('-', ' ').toUpperCase()}</p>
                    </div>
                    {project.actual_completion && (
                      <div>
                        <span className="text-sm text-gray-500">Actual Completion</span>
                        <p className="font-medium">{formatDate(project.actual_completion)}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Features */}
                {project.features && project.features.length > 0 && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {project.features.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Milestones</span>
                      <span className="font-medium">{milestones.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completed Milestones</span>
                      <span className="font-medium">
                        {milestones.filter(m => m.status === 'completed').length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Communications</span>
                      <span className="font-medium">{communications.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Project Updates</span>
                      <span className="font-medium">{updates.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Milestones</h3>
                {milestones.length === 0 ? (
                  <p className="text-gray-600">No milestones found for this project.</p>
                ) : (
                  <div className="space-y-4">
                    {milestones.map((milestone, index) => (
                      <div key={milestone.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{milestone.title}</h4>
                            <p className="text-gray-600 mt-1">{milestone.description}</p>
                            <div className="flex items-center mt-2 space-x-4">
                              <span className="text-sm text-gray-500">Due: {formatDate(milestone.due_date)}</span>
                              {milestone.completed_date && (
                                <span className="text-sm text-gray-500">Completed: {formatDate(milestone.completed_date)}</span>
                              )}
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                            milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {milestone.status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'communications' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Communications</h3>
                {communications.length === 0 ? (
                  <p className="text-gray-600">No communications found for this project.</p>
                ) : (
                  <div className="space-y-4">
                    {communications.map((comm) => (
                      <div key={comm.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center">
                            <span className="font-medium text-gray-900">{comm.from_name}</span>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                              comm.type === 'client' ? 'bg-blue-100 text-blue-800' :
                              comm.type === 'developer' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {comm.type.toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm text-gray-500">{formatDateTime(comm.created)}</span>
                        </div>
                        <p className="text-gray-700">{comm.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Updates</h3>
                {updates.length === 0 ? (
                  <p className="text-gray-600">No updates found for this project.</p>
                ) : (
                  <div className="space-y-4">
                    {updates.map((update) => (
                      <div key={update.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center">
                            <h4 className="font-semibold text-gray-900">{update.title}</h4>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                              update.type === 'milestone' ? 'bg-green-100 text-green-800' :
                              update.type === 'progress' ? 'bg-blue-100 text-blue-800' :
                              update.type === 'issue' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {update.type.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-gray-500">{formatDateTime(update.created)}</span>
                            {update.progress_percentage && (
                              <div className="text-sm font-medium text-blue-600">
                                {update.progress_percentage}% Progress
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-gray-700">{update.description}</p>
                        {!update.is_visible_to_client && (
                          <div className="mt-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                              Internal Only
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;