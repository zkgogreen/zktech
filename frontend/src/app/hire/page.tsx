'use client';

import React, { useState, useEffect } from 'react';
import { Calculator, Clock, DollarSign, User, FileText, Code, Smartphone, Server, Bug, Search, CheckCircle, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

const HirePage: React.FC = () => {
  const router = useRouter();
  const [config, setConfig] = useState({
    projectTypes: [],
    budgetRanges: [],
    timelineOptions: [],
    featureOptions: [],
    priorityLevels: []
  });
  
  const [formData, setFormData] = useState({
    // Client Information
    name: '',
    email: '',
    phone: '',
    company: '',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientCompany: '',
    
    // Project Information
    projectName: '',
    projectTitle: '',
    projectDescription: '',
    projectType: 'web-development',
    serviceType: 'web-development',
    techStack: '',
    projectDuration: '',
    workModel: 'per-project',
    budget: '',
    urgency: 'normal',
    priority: 'medium',
    timeline: '',
    description: '',
    features: [],
    additionalNotes: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [estimatedPrice, setEstimatedPrice] = useState(15000000); // Default to web development price
  const [estimatedDuration, setEstimatedDuration] = useState('4-8 minggu'); // Default duration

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

  // Load config from JSON file
  useEffect(() => {
    const loadConfig = async () => {
      try {
        const response = await fetch('/client-portal.json');
        if (response.ok) {
          const data = await response.json();
          setConfig(data);
        } else {
          console.error('Failed to load config');
          // Fallback config
          setConfig({
            projectTypes: ['Website Development', 'Mobile App', 'E-commerce', 'Custom Software'],
            budgetRanges: ['< Rp 5 juta', 'Rp 5-10 juta', 'Rp 10-25 juta', 'Rp 25-50 juta', '> Rp 50 juta'],
            timelineOptions: ['1-2 minggu', '3-4 minggu', '1-2 bulan', '3-6 bulan', '> 6 bulan'],
            featureOptions: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'API Integration'],
            priorityLevels: ['low', 'medium', 'high', 'urgent']
          });
        }
      } catch (error) {
        console.error('Error loading config:', error);
      }
    };
    
    loadConfig();
  }, []);

  // Calculate estimated price
  useEffect(() => {
    console.log('Calculating price with:', {
      projectType: formData.projectType,
      serviceType: formData.serviceType,
      workModel: formData.workModel,
      priority: formData.priority,
      urgency: formData.urgency,
      timeline: formData.timeline
    });
    
    // Selalu gunakan nilai default jika tidak ada nilai yang dipilih
    const serviceValue = formData.projectType || formData.serviceType || 'web-development';
    let selectedService = serviceTypes.find(s => s.value === serviceValue);
    
    // Jika masih undefined, gunakan nilai default pertama
    if (!selectedService) {
      selectedService = serviceTypes[0];
    }
    
    // Selalu gunakan nilai default jika tidak ada nilai yang dipilih
    let selectedWorkModel = workModels.find(w => w.value === formData.workModel);
    if (!selectedWorkModel) {
      selectedWorkModel = workModels[0];
    }
    
    // Selalu gunakan nilai default jika tidak ada nilai yang dipilih
    const urgencyValue = formData.priority || formData.urgency || 'normal';
    let selectedUrgency = urgencyLevels.find(u => u.value === urgencyValue);
    if (!selectedUrgency) {
      selectedUrgency = urgencyLevels[0];
    }
    
    console.log('Selected values:', { 
      selectedService, 
      selectedWorkModel, 
      selectedUrgency 
    });
    
    // Sekarang kita selalu memiliki nilai yang valid
    let basePrice = selectedService.basePrice;
    let price = basePrice * selectedWorkModel.multiplier * selectedUrgency.multiplier;
    
    // Tambahkan faktor timeline ke perhitungan harga
    if (formData.timeline) {
      let timelineMultiplier = 1;
      // Semakin pendek timeline, semakin tinggi multiplier
      if (formData.timeline === '1-2 minggu') {
        timelineMultiplier = 1.3; // Rush job
      } else if (formData.timeline === '3-4 minggu') {
        timelineMultiplier = 1.15; // Fast track
      } else if (formData.timeline === '1-2 bulan') {
        timelineMultiplier = 1; // Standard
      } else if (formData.timeline === '3-6 bulan') {
        timelineMultiplier = 0.9; // Extended
      } else if (formData.timeline === '> 6 bulan') {
        timelineMultiplier = 0.8; // Long term
      }
      price *= timelineMultiplier;
      console.log('Applied timeline multiplier:', timelineMultiplier);
    }
    
    // Add complexity factor based on description length and keywords
    const description = (formData.description || formData.projectDescription || '').toLowerCase();
    let complexityMultiplier = 1;
    
    if (description.includes('enterprise') || description.includes('scalable') || description.includes('microservice')) {
      complexityMultiplier = 2;
    } else if (description.includes('integration') || description.includes('api') || description.includes('database')) {
      complexityMultiplier = 1.5;
    } else if (description.length > 200) {
      complexityMultiplier = 1.3;
    }
    
    // Add feature complexity
    if (formData.features && formData.features.length > 0) {
      const featureComplexity = 1 + (formData.features.length * 0.05); // 5% increase per feature
      complexityMultiplier *= featureComplexity;
    }
    
    price *= complexityMultiplier;
    console.log('Final price calculation:', { basePrice, price, complexityMultiplier });
    setEstimatedPrice(Math.round(price));
    setEstimatedDuration(selectedService.baseDuration);
    
    // Validate budget compatibility after price calculation
    if (formData.budget) {
      validateBudgetCompatibility();
    }
  }, [formData.projectType, formData.serviceType, formData.workModel, formData.priority, formData.urgency, formData.description, formData.projectDescription, formData.features, formData.budget, formData.timeline]);
  
  // Separate function to validate budget compatibility
  const validateBudgetCompatibility = () => {
    if (!formData.budget) return true;
    
    const isCompatible = checkBudgetCompatibility();
    
    // Update error message if needed
    if (!isCompatible) {
      setErrors(prev => ({
        ...prev,
        budget: 'Estimasi harga melebihi budget yang dipilih. Silakan pilih budget yang lebih tinggi atau kurangi fitur.'
      }));
    } else {
      // Clear budget error if it exists
      setErrors(prev => {
        const newErrors = { ...prev };
        if (newErrors.budget) {
          delete newErrors.budget;
        }
        return newErrors;
      });
    }
    
    return isCompatible;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => {
      const features = [...prev.features];
      if (features.includes(feature)) {
        return { ...prev, features: features.filter(f => f !== feature) };
      } else {
        return { ...prev, features: [...features, feature] };
      }
    });
  };

  // Check if estimated price exceeds budget range
  const checkBudgetCompatibility = () => {
    if (!formData.budget) return true; // Skip check if no budget selected
    
    // Extract numeric values from budget range string
    // Format examples: "< Rp 5 juta", "Rp 5-10 juta", "> Rp 50 juta"
    const budgetStr = formData.budget;
    let maxBudget = 0;
    
    if (budgetStr.includes('<')) {
      // Format: "< Rp X juta"
      const match = budgetStr.match(/< Rp (\d+)/i);
      if (match && match[1]) {
        maxBudget = parseInt(match[1]) * 1000000;
      }
    } else if (budgetStr.includes('-')) {
      // Format: "Rp X-Y juta"
      const match = budgetStr.match(/Rp (\d+)-(\d+)/i);
      if (match && match[2]) {
        maxBudget = parseInt(match[2]) * 1000000;
      }
    } else if (budgetStr.includes('>')) {
      // Format: "> Rp X juta" - no upper limit
      return true;
    }
    
    // Check if estimated price exceeds max budget
    return estimatedPrice <= maxBudget;
  };
  
  // Get recommended features to remove to meet budget
  const getFeaturesToRemove = () => {
    if (!formData.budget || checkBudgetCompatibility() || formData.features.length === 0) {
      return [];
    }
    
    // Extract max budget value
    const budgetStr = formData.budget;
    let maxBudget = 0;
    
    if (budgetStr.includes('<')) {
      const match = budgetStr.match(/< Rp (\d+)/i);
      if (match && match[1]) {
        maxBudget = parseInt(match[1]) * 1000000;
      }
    } else if (budgetStr.includes('-')) {
      const match = budgetStr.match(/Rp (\d+)-(\d+)/i);
      if (match && match[2]) {
        maxBudget = parseInt(match[2]) * 1000000;
      }
    } else {
      return [];
    }
    
    // Calculate how much we need to reduce
    const excessAmount = estimatedPrice - maxBudget;
    if (excessAmount <= 0) return [];
    
    // Estimate price per feature (rough approximation)
    const basePrice = serviceTypes.find(s => s.value === (formData.projectType || formData.serviceType || 'web-development'))?.basePrice || 15000000;
    const pricePerFeature = basePrice * 0.05; // 5% of base price per feature
    
    // Calculate how many features to remove
    const featuresToRemoveCount = Math.ceil(excessAmount / pricePerFeature);
    
    // Return the last N features (assuming they were added in order of importance)
    return formData.features.slice(-Math.min(featuresToRemoveCount, formData.features.length));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Client Information validation
    if (!formData.name && !formData.clientName) newErrors.name = 'Nama harus diisi';
    if (!formData.email && !formData.clientEmail) newErrors.email = 'Email harus diisi';
    if (!formData.phone && !formData.clientPhone) newErrors.phone = 'Nomor telepon harus diisi';
    
    // Project Information validation
    if (!formData.projectTitle && !formData.projectName) newErrors.projectTitle = 'Judul proyek harus diisi';
    if (!formData.projectType && !formData.serviceType) newErrors.projectType = 'Jenis proyek harus dipilih';
    if (!formData.description && !formData.projectDescription) newErrors.description = 'Deskripsi proyek harus diisi';
    if (!formData.budget) newErrors.budget = 'Budget harus dipilih';
    if (!formData.timeline) newErrors.timeline = 'Timeline harus dipilih';
    
    // Check if estimated price exceeds budget
    if (formData.budget && !checkBudgetCompatibility()) {
      newErrors.budget = 'Estimasi harga melebihi budget yang dipilih. Silakan pilih budget yang lebih tinggi atau kurangi fitur.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      // Prepare data for submission
      const submissionData = {
        clientInfo: {
          name: formData.name || formData.clientName,
          email: formData.email || formData.clientEmail,
          phone: formData.phone || formData.clientPhone,
          company: formData.company || formData.clientCompany
        },
        projectInfo: {
          title: formData.projectTitle || formData.projectName,
          type: formData.projectType || formData.serviceType,
          description: formData.description || formData.projectDescription,
          budget: formData.budget,
          timeline: formData.timeline,
          features: formData.features,
          priority: formData.priority || formData.urgency,
          additionalNotes: formData.additionalNotes,
          techStack: formData.techStack,
          workModel: formData.workModel
        },
        estimatedPrice: estimatedPrice,
        estimatedDuration: estimatedDuration
      };
      
      // Here you would typically send the data to your backend
      // For now, we'll simulate a successful submission
      console.log('Form submitted:', submissionData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus('success');
      
      // Store the submission data in localStorage for the invoice page
      localStorage.setItem('projectSubmission', JSON.stringify(submissionData));
      
      // Redirect to invoice page
      setTimeout(() => {
        router.push('/invoice');
      }, 1500);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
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
                        name="name"
                        value={formData.name || formData.clientName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.name ? 'border-red-500' : 'border-gray-300'
                        } placeholder-gray-500 text-gray-900`}
                        placeholder="Nama lengkap Anda"
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email || formData.clientEmail}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        } placeholder-gray-500 text-gray-900`}
                        placeholder="email@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nomor Telepon *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone || formData.clientPhone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        } placeholder-gray-500 text-gray-900`}
                        placeholder="08xxxxxxxxxx"
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Perusahaan (Opsional)
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company || formData.clientCompany}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors placeholder-gray-500 text-gray-900"
                        placeholder="Nama perusahaan"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Project Information */}
                <div className="border-t pt-6 space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 border-b pb-2">Informasi Proyek</h3>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Judul Proyek *
                    </label>
                    <input
                      type="text"
                      name="projectTitle"
                      value={formData.projectTitle || formData.projectName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.projectTitle ? 'border-red-500' : 'border-gray-300'
                      } placeholder-gray-500 text-gray-900`}
                      placeholder="Contoh: Website E-commerce Fashion"
                    />
                    {errors.projectTitle && <p className="text-red-500 text-sm mt-1">{errors.projectTitle}</p>}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Proyek *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType || formData.serviceType}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.projectType ? 'border-red-500' : 'border-gray-300'
                        } text-gray-900`}
                      >
                        <option value="">Pilih jenis proyek</option>
                        {config.projectTypes.length > 0 ? (
                          config.projectTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))
                        ) : (
                          serviceTypes.map(service => (
                            <option key={service.value} value={service.value}>
                              {service.label}
                            </option>
                          ))
                        )}
                      </select>
                      {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>}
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors placeholder-gray-500 text-gray-900"
                        placeholder="Contoh: React, Node.js, PostgreSQL"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prioritas
                      </label>
                      <select
                        name="priority"
                        value={formData.priority || formData.urgency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-gray-900"
                      >
                        {config.priorityLevels.length > 0 ? (
                          config.priorityLevels.map(level => (
                            <option key={level} value={level}>
                              {level === 'low' ? 'Rendah' : level === 'medium' ? 'Sedang' : level === 'high' ? 'Tinggi' : 'Mendesak'}
                            </option>
                          ))
                        ) : (
                          urgencyLevels.map(level => (
                            <option key={level.value} value={level.value}>
                              {level.label}
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Model Kerja *
                      </label>
                      <select
                        name="workModel"
                        value={formData.workModel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-gray-900"
                      >
                        <option value="">Pilih model kerja</option>
                        {workModels.map(model => (
                          <option key={model.value} value={model.value}>
                            {model.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Budget *
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.budget ? 'border-red-500' : 'border-gray-300'
                        } text-gray-900`}
                      >
                        <option value="">Pilih range budget</option>
                        {config.budgetRanges.map(range => (
                          <option key={range} value={range}>{range}</option>
                        ))}
                      </select>
                      {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Timeline *
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          errors.timeline ? 'border-red-500' : 'border-gray-300'
                        } text-gray-900`}
                      >
                        <option value="">Pilih timeline</option>
                        {config.timelineOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                      {errors.timeline && <p className="text-red-500 text-sm mt-1">{errors.timeline}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deskripsi Proyek *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description || formData.projectDescription}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.description ? 'border-red-500' : 'border-gray-300'
                      } placeholder-gray-500 text-gray-900`}
                      placeholder="Jelaskan detail proyek, tujuan, target audience, dan requirement khusus..."
                    />
                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                  </div>

                  {/* Features Selection */}
                  <div id="features-section">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Fitur yang Dibutuhkan
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {config.featureOptions.map(feature => {
                        // Deskripsi tooltip untuk setiap fitur
                        const tooltipDesc = {
                          'User Authentication': 'Sistem login/register untuk pengguna dengan manajemen akses dan keamanan',
                          'Payment Gateway': 'Integrasi dengan berbagai metode pembayaran seperti bank transfer, e-wallet, dan kartu kredit',
                          'Admin Dashboard': 'Panel admin untuk mengelola konten, pengguna, dan data aplikasi',
                          'API Integration': 'Koneksi dengan layanan pihak ketiga seperti media sosial, analitik, atau sistem lainnya',
                          'Real-time Chat': 'Fitur chat langsung antara pengguna dengan dukungan pesan instan dan notifikasi',
                          'Push Notifications': 'Notifikasi real-time ke perangkat pengguna untuk update penting dan aktivitas',
                          'Database Design': 'Perancangan struktur database yang optimal untuk performa dan skalabilitas',
                          'Responsive Design': 'Tampilan yang menyesuaikan dengan sempurna di semua ukuran layar dan perangkat',
                          'SEO Optimization': 'Optimasi mesin pencari untuk meningkatkan peringkat dan visibilitas website',
                          'Analytics Integration': 'Integrasi dengan tools analitik untuk melacak performa dan perilaku pengguna',
                          'Multi-language Support': 'Dukungan untuk multiple bahasa dan lokalisasi konten',
                          'File Upload/Download': 'Sistem untuk mengunggah dan mengunduh file dengan manajemen penyimpanan',
                          'Email Integration': 'Integrasi dengan layanan email untuk notifikasi, newsletter, dan komunikasi',
                          'Social Media Login': 'Opsi login menggunakan akun media sosial seperti Google, Facebook, Twitter',
                          'Search Functionality': 'Fitur pencarian canggih dengan filter dan hasil yang relevan',
                          'Report Generation': 'Pembuatan laporan otomatis dengan visualisasi data dan export options',
                          'Data Export/Import': 'Kemampuan untuk mengekspor dan mengimpor data dalam berbagai format',
                          'Security Features': 'Fitur keamanan lanjutan seperti enkripsi, CSRF protection, dan audit logs',
                          'Performance Optimization': 'Optimasi performa untuk kecepatan loading dan responsivitas aplikasi',
                          'Third-party Integrations': 'Integrasi dengan layanan dan API pihak ketiga untuk fungsionalitas tambahan'
                        };
                        
                        return (
                          <label key={feature} className="flex items-center space-x-2 cursor-pointer group relative">
                            <input
                              type="checkbox"
                              checked={formData.features.includes(feature)}
                              onChange={() => handleFeatureToggle(feature)}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span 
                              className="text-sm text-gray-700 border-b border-dotted border-gray-400"
                              title={tooltipDesc[feature as keyof typeof tooltipDesc] || `Fitur ${feature}`}
                            >
                              {feature}
                            </span>
                            <div className="absolute left-0 bottom-full mb-2 w-48 bg-gray-900 text-white text-xs rounded p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                              {tooltipDesc[feature as keyof typeof tooltipDesc] || `Fitur ${feature}`}
                              <div className="absolute left-3 top-full w-3 h-3 bg-gray-900 transform rotate-45"></div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catatan Tambahan
                    </label>
                    <textarea
                      name="additionalNotes"
                      value={formData.additionalNotes}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors placeholder-gray-500 text-gray-900"
                      placeholder="Informasi tambahan, referensi, atau requirement khusus lainnya..."
                    />
                  </div>
                </div>

                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-800">
                          Data proyek berhasil dikirim! Anda akan dialihkan ke halaman invoice...
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-red-800">
                          Terjadi kesalahan saat mengirim data. Silakan coba lagi.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Mengirim...
                    </div>
                  ) : (
                    <>
                      Submit Project Request
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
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
                  
                  {formData.budget && !checkBudgetCompatibility() && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-sm text-red-800">
                        <strong>Perhatian:</strong> Estimasi harga melebihi budget yang dipilih. Anda dapat:
                      </p>
                      <ul className="list-disc ml-5 mt-2 text-sm text-red-800">
                        <li>Memilih budget yang lebih tinggi</li>
                        <li>Mengurangi fitur yang dibutuhkan</li>
                        <li>Memilih timeline yang lebih panjang</li>
                        <li>Diskusikan dengan tim kami untuk solusi custom</li>
                      </ul>
                      
                      {getFeaturesToRemove().length > 0 && (
                            <div className="mt-3 bg-white border border-red-100 rounded-lg p-3">
                              <h4 className="text-sm font-medium text-red-800">Rekomendasi Fitur untuk Dikurangi</h4>
                              <p className="text-xs text-gray-600 mt-1">Berdasarkan analisis kami, Anda dapat mempertimbangkan untuk mengurangi fitur berikut:</p>
                              <ul className="list-disc ml-5 mt-1 text-sm text-gray-700">
                                {getFeaturesToRemove().map((feature, index) => {
                                  // Estimate price reduction for this feature
                                  const basePrice = serviceTypes.find(s => s.value === (formData.projectType || formData.serviceType || 'web-development'))?.basePrice || 15000000;
                                  const pricePerFeature = basePrice * 0.05; // 5% of base price per feature
                                  const formattedReduction = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(pricePerFeature);
                                  
                                  return (
                                    <li key={index} className="flex justify-between items-center">
                                      <span>{feature}</span>
                                      <span className="text-xs text-red-600 font-medium">-{formattedReduction}</span>
                                    </li>
                                  );
                                })}
                              </ul>
                              <div className="mt-3 pt-2 border-t border-gray-100">
                                <div className="flex justify-between text-sm">
                                  <span className="font-medium">Estimasi saat ini:</span>
                                  <span className="font-medium">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(estimatedPrice)}</span>
                                </div>
                                <div className="flex justify-between text-sm mt-1">
                                  <span className="font-medium">Estimasi setelah penyesuaian:</span>
                                  <span className="font-medium text-green-600">
                                    {(() => {
                                      const basePrice = serviceTypes.find(s => s.value === (formData.projectType || formData.serviceType || 'web-development'))?.basePrice || 15000000;
                                      const pricePerFeature = basePrice * 0.05; // 5% of base price per feature
                                      const adjustedPrice = estimatedPrice - (getFeaturesToRemove().length * pricePerFeature);
                                      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(adjustedPrice);
                                    })()}
                                  </span>
                                </div>
                                <div className="mt-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      // Remove recommended features from selection
                                      const featuresToRemove = getFeaturesToRemove();
                                      const updatedFeatures = formData.features.filter(f => !featuresToRemove.includes(f));
                                      setFormData(prev => ({
                                        ...prev,
                                        features: updatedFeatures
                                      }));
                                    }}
                                    className="w-full py-2 px-3 border border-green-300 rounded-md shadow-sm text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                  >
                                    Terapkan Rekomendasi
                                  </button>
                                </div>
                              </div>
                              <p className="text-xs text-gray-500 mt-2 italic">*Estimasi ini hanya perkiraan dan dapat berubah setelah konsultasi lebih lanjut</p>
                            </div>
                          )}
                      
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button 
                          type="button"
                          onClick={() => {
                            // Scroll to budget selection
                            const budgetElement = document.querySelector('[name="budget"]');
                            if (budgetElement) {
                              budgetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              setTimeout(() => {
                                (budgetElement as HTMLElement).focus();
                              }, 500);
                            }
                          }}
                          className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                        >
                          Ubah Budget
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            // Scroll to features section
                            const featuresElement = document.querySelector('#features-section');
                            if (featuresElement) {
                              featuresElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className="text-xs bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition-colors"
                        >
                          Sesuaikan Fitur
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            // Open chat or contact form
                            const contactElement = document.querySelector('#faq-section');
                            if (contactElement) {
                              contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors"
                        >
                          Konsultasi Gratis
                        </button>
                      </div>
                    </div>
                  )}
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
            
            {/* FAQ Section */}
            <div id="faq-section" className="mt-8 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">FAQ</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Bagaimana jika estimasi harga melebihi budget saya?</h4>
                  <p className="text-gray-600 text-sm">
                    Jika estimasi harga melebihi budget Anda, kami menawarkan beberapa solusi:
                  </p>
                  <ul className="list-disc ml-5 mt-2 text-sm text-gray-600">
                    <li>Menyesuaikan scope project dengan mengurangi fitur yang tidak prioritas</li>
                    <li>Mengimplementasikan project secara bertahap (phased approach)</li>
                    <li>Menawarkan opsi pembayaran yang lebih fleksibel</li>
                    <li>Memberikan alternatif teknologi yang lebih cost-effective</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Apakah ada opsi pembayaran bertahap?</h4>
                  <p className="text-gray-600 text-sm">
                    Ya, kami menawarkan beberapa skema pembayaran bertahap untuk membantu Anda mengelola cash flow:
                  </p>
                  <ul className="list-disc ml-5 mt-2 text-sm text-gray-600">
                    <li><span className="font-medium">Pembayaran 3 Tahap:</span> 30% di awal, 40% saat milestone tengah, 30% saat selesai</li>
                    <li><span className="font-medium">Pembayaran per Milestone:</span> Pembayaran berdasarkan penyelesaian fitur-fitur utama</li>
                    <li><span className="font-medium">Retainer Bulanan:</span> Untuk proyek jangka panjang dengan pembayaran tetap bulanan</li>
                    <li><span className="font-medium">Cicilan:</span> Untuk proyek besar dengan pembayaran yang dibagi dalam periode 6-12 bulan</li>
                  </ul>
                  <p className="mt-2 text-sm text-gray-600 italic">
                    Hubungi tim kami untuk mendiskusikan opsi pembayaran yang paling sesuai dengan kebutuhan Anda.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Apakah estimasi harga bisa berubah?</h4>
                  <p className="text-gray-600 text-sm">
                    Estimasi awal bersifat indikatif berdasarkan informasi yang Anda berikan. Setelah konsultasi detail, kami akan memberikan proposal final dengan harga tetap yang tidak akan berubah selama scope project tetap sama.
                  </p>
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