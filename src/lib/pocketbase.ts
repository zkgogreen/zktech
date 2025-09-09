import PocketBase from 'pocketbase';

// Initialize PocketBase client
const pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090');

// Enable auto cancellation for duplicate requests
pb.autoCancellation(false);

// Types for our collections
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  created: string;
  updated: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  client_user?: string;
  status: 'planning' | 'in-progress' | 'review' | 'completed' | 'on-hold';
  progress: number;
  start_date: string;
  estimated_completion: string;
  actual_completion?: string;
  budget: number;
  description: string;
  features: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assigned_developer: string;
  project_type: 'website' | 'mobile-app' | 'web-app' | 'api' | 'other';
  created: string;
  updated: string;
}

export interface Milestone {
  id: string;
  project: string;
  title: string;
  description?: string;
  status: 'completed' | 'in-progress' | 'pending';
  due_date: string;
  completed_date?: string;
  order: number;
  created: string;
  updated: string;
}

export interface Communication {
  id: string;
  project: string;
  from_user?: string;
  from_name: string;
  message: string;
  type: 'client' | 'developer' | 'system';
  is_read: boolean;
  attachments?: string[];
  created: string;
  updated: string;
}

export interface ProjectFile {
  id: string;
  project: string;
  name: string;
  file: string;
  type: 'design' | 'document' | 'code' | 'asset' | 'requirement' | 'mockup' | 'screenshot';
  description?: string;
  uploaded_by?: string;
  is_public: boolean;
  created: string;
  updated: string;
}

export interface ProjectUpdate {
  id: string;
  project: string;
  title: string;
  description: string;
  type: 'progress' | 'milestone' | 'issue' | 'completion' | 'delay' | 'meeting' | 'approval';
  progress_percentage?: number;
  created_by?: string;
  is_visible_to_client: boolean;
  attachments?: string[];
  created: string;
  updated: string;
}

// Authentication helpers
export const auth = {
  // Login with email and password
  async login(email: string, password: string) {
    try {
      const authData = await pb.collection('users').authWithPassword(email, password);
      return {
        success: true,
        data: authData,
        message: 'Login successful'
      };
    } catch (error: any) {
      return {
        success: false,
        data: null,
        message: error.message || 'Login failed'
      };
    }
  },

  // Register new user
  async register(email: string, password: string, passwordConfirm: string, name: string) {
    try {
      const userData = {
        email,
        password,
        passwordConfirm,
        name
      };
      
      const record = await pb.collection('users').create(userData);
      
      // Auto login after registration
      const authData = await pb.collection('users').authWithPassword(email, password);
      
      return {
        success: true,
        data: authData,
        message: 'Registration successful'
      };
    } catch (error: any) {
      return {
        success: false,
        data: null,
        message: error.message || 'Registration failed'
      };
    }
  },

  // Logout
  logout() {
    pb.authStore.clear();
  },

  // Check if user is authenticated
  isAuthenticated() {
    return pb.authStore.isValid;
  },

  // Get current user
  getCurrentUser() {
    return pb.authStore.model as User | null;
  },

  // Refresh authentication
  async refresh() {
    try {
      if (pb.authStore.isValid) {
        await pb.collection('users').authRefresh();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Auth refresh failed:', error);
      return false;
    }
  }
};

// API helpers with standardized response format
export const api = {
  // Projects
  projects: {
    async getAll(page = 1, perPage = 50) {
      try {
        const records = await pb.collection('projects').getList(page, perPage, {
          sort: '-created',
          expand: 'client_user'
        });
        return {
          status: 'success',
          data: records,
          message: null
        };
      } catch (error: any) {
        return {
          status: 'error',
          data: null,
          message: error.message || 'Failed to fetch projects'
        };
      }
    },

    async getById(id: string) {
      try {
        const record = await pb.collection('projects').getOne(id, {
          expand: 'client_user'
        });
        return {
          status: 'success',
          data: record,
          message: null
        };
      } catch (error: any) {
        return {
          status: 'error',
          data: null,
          message: error.message || 'Failed to fetch project'
        };
      }
    },

    async create(data: Partial<Project>) {
      try {
        const record = await pb.collection('projects').create(data);
        return {
          status: 'success',
          data: record,
          message: 'Project created successfully'
        };
      } catch (error: any) {
        return {
          status: 'error',
          data: null,
          message: error.message || 'Failed to create project'
        };
      }
    },

    async update(id: string, data: Partial<Project>) {
      try {
        const record = await pb.collection('projects').update(id, data);
        return {
          status: 'success',
          data: record,
          message: 'Project updated successfully'
        };
      } catch (error: any) {
        return {
          status: 'error',
          data: null,
          message: error.message || 'Failed to update project'
        };
      }
    },

    async delete(id: string) {
      try {
        await pb.collection('projects').delete(id);
        return {
          status: 'success',
          data: null,
          message: 'Project deleted successfully'
        };
      } catch (error: any) {
        return {
          status: 'error',
          data: null,
          message: error.message || 'Failed to delete project'
        };
      }
    }
  }
};

// Export the PocketBase instance
export default pb;