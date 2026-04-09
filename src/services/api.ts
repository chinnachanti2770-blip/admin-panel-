import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://api-placeholder.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT to headers if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (credentials: any) => {
    // In a real app, this would call the backend
    // For now, we'll simulate a successful login
    console.log('Logging in with:', credentials);
    return { token: 'mock-jwt-token', user: { name: 'Admin User', email: 'admin@aesthetic.ai' } };
  },
  logout: () => {
    localStorage.removeItem('admin_token');
  },
};

export const adminService = {
  getDashboardStats: async () => {
    // Mock data
    return {
      totalPatients: 1250,
      totalDoctors: 48,
      totalConsultations: 3420,
      totalTreatments: 890,
      totalRevenue: 45200,
      aiUsage: {
        gptVision: 5600,
        gemini: 4200,
      },
    };
  },
  getDoctors: async () => {
    return [
      { id: '1', name: 'Dr. Sarah Smith', status: 'active', activity: '2 hours ago', treatmentsCount: 156 },
      { id: '2', name: 'Dr. James Wilson', status: 'pending', activity: '1 day ago', treatmentsCount: 89 },
      { id: '3', name: 'Dr. Elena Rodriguez', status: 'blocked', activity: '5 days ago', treatmentsCount: 234 },
    ];
  },
  getPatients: async () => {
    return [
      { id: '1', name: 'Alice Johnson', activity: 'Scanning now', scansCount: 12 },
      { id: '2', name: 'Bob Miller', activity: 'Consultation pending', scansCount: 5 },
      { id: '3', name: 'Charlie Brown', activity: 'Treatment completed', scansCount: 8 },
    ];
  },
  getTreatments: async () => {
    return [
      { 
        id: '1', 
        type: 'custom', 
        description: 'Jawline contouring with fillers', 
        doctorSetPrice: 1200, 
        platformFee: 216, 
        finalPrice: 1416,
        doctorName: 'Dr. Sarah Smith',
        patientName: 'Alice Johnson',
        date: '2024-03-20',
        status: 'completed'
      },
      { 
        id: '2', 
        type: 'predefined', 
        description: '', // Missing description test
        doctorSetPrice: 5000, // Abnormal pricing test
        platformFee: 900, 
        finalPrice: 5900,
        doctorName: 'Dr. James Wilson',
        patientName: 'Bob Miller',
        date: '2024-03-21',
        status: 'pending'
      },
    ];
  },
  getAIUsage: async () => {
    return {
      gptVision: { requests: 12500, successRate: 98.5, cost: 450 },
      gemini: { requests: 8900, successRate: 99.2, cost: 320 },
      trends: [
        { date: 'Mon', requests: 400 },
        { date: 'Tue', requests: 600 },
        { date: 'Wed', requests: 550 },
        { date: 'Thu', requests: 800 },
        { date: 'Fri', requests: 700 },
        { date: 'Sat', requests: 300 },
        { date: 'Sun', requests: 250 },
      ]
    };
  },
  getSimulations: async () => {
    return [
      { 
        id: '1', 
        patientName: 'Alice Johnson', 
        beforeImage: 'https://picsum.photos/seed/face1/400/400', 
        afterImage: 'https://picsum.photos/seed/face1-after/400/400', 
        status: 'pending',
        date: '2024-03-20'
      },
      { 
        id: '2', 
        patientName: 'Bob Miller', 
        beforeImage: 'https://picsum.photos/seed/face2/400/400', 
        afterImage: 'https://picsum.photos/seed/face2-after/400/400', 
        status: 'approved',
        date: '2024-03-19'
      },
    ];
  },
  getRevenueData: async () => {
    return {
      totalEarnings: 45200,
      trends: [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 5000 },
        { name: 'Apr', value: 4500 },
      ],
      byDoctor: [
        { name: 'Dr. Sarah Smith', revenue: 12000 },
        { name: 'Dr. Elena Rodriguez', revenue: 15000 },
        { name: 'Dr. James Wilson', revenue: 8000 },
      ]
    };
  },
  createDoctor: async (doctorData: any) => {
    // In a real app, this would be:
    // const response = await api.post('/admin/doctors/create', doctorData);
    // return response.data;
    
    console.log('Creating doctor with data:', doctorData);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate success
    return { 
      success: true, 
      message: 'Doctor added successfully. Login details sent via email.',
      doctor: { id: Math.random().toString(36).substr(2, 9), ...doctorData, status: 'active', activity: 'Just now', treatmentsCount: 0 }
    };
  }
};

export default api;
