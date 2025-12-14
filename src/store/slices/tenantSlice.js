import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { superAdminAPI } from '../../lib/api'

// Async thunks for tenant operations

// Get all tenants with optional filters
export const fetchTenants = createAsyncThunk(
  'tenants/fetchTenants',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.getTenants(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch tenants')
    }
  }
)

// Get single tenant by ID
export const fetchTenantById = createAsyncThunk(
  'tenants/fetchTenantById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.getTenantById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch tenant')
    }
  }
)

// Create new tenant
export const createTenant = createAsyncThunk(
  'tenants/createTenant',
  async (tenantData, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.createTenant(tenantData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to create tenant')
    }
  }
)

// Update existing tenant
export const updateTenant = createAsyncThunk(
  'tenants/updateTenant',
  async ({ id, tenantData }, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.updateTenant(id, tenantData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update tenant')
    }
  }
)

// Delete tenant (soft delete)
export const deleteTenant = createAsyncThunk(
  'tenants/deleteTenant',
  async (id, { rejectWithValue }) => {
    try {
      await superAdminAPI.deleteTenant(id)
      return id
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete tenant')
    }
  }
)

// Restore deleted tenant
export const restoreTenant = createAsyncThunk(
  'tenants/restoreTenant',
  async (id, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.restoreTenant(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to restore tenant')
    }
  }
)

// Get dashboard statistics
export const fetchDashboardStats = createAsyncThunk(
  'tenants/fetchDashboardStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await superAdminAPI.getDashboardStats()
      return response.data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch dashboard stats')
    }
  }
)

// Initial state
const initialState = {
  tenants: [],
  total: 0,
  currentTenant: null,
  dashboardStats: null,
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  successMessage: null,
}

// Tenant slice
const tenantSlice = createSlice({
  name: 'tenants',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null
    },
    clearCurrentTenant: (state) => {
      state.currentTenant = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Tenants
    builder
      .addCase(fetchTenants.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTenants.fulfilled, (state, action) => {
        state.isLoading = false
        state.tenants = action.payload.tenants || []
        state.total = action.payload.total || 0
        state.error = null
      })
      .addCase(fetchTenants.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch Tenant By ID
    builder
      .addCase(fetchTenantById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTenantById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentTenant = action.payload
        state.error = null
      })
      .addCase(fetchTenantById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create Tenant
    builder
      .addCase(createTenant.pending, (state) => {
        state.isCreating = true
        state.error = null
        state.successMessage = null
      })
      .addCase(createTenant.fulfilled, (state, action) => {
        state.isCreating = false
        state.tenants.push(action.payload)
        state.total += 1
        state.successMessage = 'Tenant created successfully'
        state.error = null
      })
      .addCase(createTenant.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update Tenant
    builder
      .addCase(updateTenant.pending, (state) => {
        state.isUpdating = true
        state.error = null
        state.successMessage = null
      })
      .addCase(updateTenant.fulfilled, (state, action) => {
        state.isUpdating = false
        const index = state.tenants.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) {
          state.tenants[index] = action.payload
        }
        if (state.currentTenant?.id === action.payload.id) {
          state.currentTenant = action.payload
        }
        state.successMessage = 'Tenant updated successfully'
        state.error = null
      })
      .addCase(updateTenant.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete Tenant
    builder
      .addCase(deleteTenant.pending, (state) => {
        state.isDeleting = true
        state.error = null
        state.successMessage = null
      })
      .addCase(deleteTenant.fulfilled, (state, action) => {
        state.isDeleting = false
        state.tenants = state.tenants.filter((t) => t.id !== action.payload)
        state.total -= 1
        state.successMessage = 'Tenant deleted successfully'
        state.error = null
      })
      .addCase(deleteTenant.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Restore Tenant
    builder
      .addCase(restoreTenant.pending, (state) => {
        state.isUpdating = true
        state.error = null
        state.successMessage = null
      })
      .addCase(restoreTenant.fulfilled, (state, action) => {
        state.isUpdating = false
        const index = state.tenants.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) {
          state.tenants[index] = action.payload
        } else {
          state.tenants.push(action.payload)
          state.total += 1
        }
        state.successMessage = 'Tenant restored successfully'
        state.error = null
      })
      .addCase(restoreTenant.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Fetch Dashboard Stats
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false
        state.dashboardStats = action.payload
        state.error = null
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearSuccessMessage, clearCurrentTenant } = tenantSlice.actions
export default tenantSlice.reducer
