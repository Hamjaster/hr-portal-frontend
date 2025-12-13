// API configuration and utilities

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

/**
 * Make API request
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }

  // Add token to headers if available
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Request failed')
    }

    return data
  } catch (error) {
    throw error
  }
}

// Auth API
export const authAPI = {
  // Create Super Admin
  createSuperAdmin: async (email, password) => {
    return apiRequest('/auth/super-admin/create', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  // Login
  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },
}

// Super Admin API
export const superAdminAPI = {
  // Dashboard stats
  getDashboardStats: async () => {
    return apiRequest('/super-admin/dashboard/stats')
  },

  // Tenants
  getTenants: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/super-admin/tenants${queryString ? `?${queryString}` : ''}`)
  },

  getTenantById: async (id) => {
    return apiRequest(`/super-admin/tenants/${id}`)
  },

  createTenant: async (tenantData) => {
    return apiRequest('/super-admin/tenants', {
      method: 'POST',
      body: JSON.stringify(tenantData),
    })
  },

  updateTenant: async (id, tenantData) => {
    return apiRequest(`/super-admin/tenants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(tenantData),
    })
  },

  deleteTenant: async (id) => {
    return apiRequest(`/super-admin/tenants/${id}`, {
      method: 'DELETE',
    })
  },

  restoreTenant: async (id) => {
    return apiRequest(`/super-admin/tenants/${id}/restore`, {
      method: 'POST',
    })
  },
}

