import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { facebookLogin, getFacebookUserProfile } from '../../lib/facebook'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  provider?: 'email' | 'google' | 'facebook' | 'apple'
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
}

// Simulated API delay
const simulateApiCall = <T>(data: T, delay = 1000): Promise<T> => {
  return new Promise((resolve) => setTimeout(() => resolve(data), delay))
}

// Async thunks for authentication
export const loginWithEmail = createAsyncThunk(
  'auth/loginWithEmail',
  async ({ email, password: _password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      // Simulated API call - replace with actual API
      // In production, password would be sent to the server
      const response = await simulateApiCall({
        id: crypto.randomUUID(),
        email,
        name: email.split('@')[0],
        provider: 'email' as const,
      })

      // Store token in localStorage (simulated)
      localStorage.setItem('auth_token', 'simulated_jwt_token_' + Date.now())
      localStorage.setItem('user', JSON.stringify(response))

      return response
    } catch {
      return rejectWithValue('Invalid email or password')
    }
  }
)

export const registerWithEmail = createAsyncThunk(
  'auth/registerWithEmail',
  async (
    { email, password: _password, name }: { email: string; password: string; name: string },
    { rejectWithValue }
  ) => {
    try {
      // Simulated API call - replace with actual API
      // In production, password would be sent to the server
      const response = await simulateApiCall({
        id: crypto.randomUUID(),
        email,
        name,
        provider: 'email' as const,
      })

      localStorage.setItem('auth_token', 'simulated_jwt_token_' + Date.now())
      localStorage.setItem('user', JSON.stringify(response))

      return response
    } catch {
      return rejectWithValue('Registration failed. Please try again.')
    }
  }
)

export const loginWithGoogle = createAsyncThunk(
  'auth/loginWithGoogle',
  async (_, { rejectWithValue }) => {
    try {
      // Simulated Google OAuth - replace with actual Google Auth
      // In production, this would redirect to Google's OAuth flow
      const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
      console.log('Google OAuth initiated with client ID:', googleClientId)

      const response = await simulateApiCall({
        id: crypto.randomUUID(),
        email: 'user@gmail.com',
        name: 'Google User',
        avatar: 'https://ui-avatars.com/api/?name=Google+User&background=4285F4&color=fff',
        provider: 'google' as const,
      })

      localStorage.setItem('auth_token', 'google_oauth_token_' + Date.now())
      localStorage.setItem('user', JSON.stringify(response))

      return response
    } catch {
      return rejectWithValue('Google login failed')
    }
  }
)

export const loginWithFacebook = createAsyncThunk(
  'auth/loginWithFacebook',
  async (_, { rejectWithValue }) => {
    try {
      // Initiate Facebook OAuth login
      const loginResponse = await facebookLogin('public_profile,email')

      if (loginResponse.status !== 'connected' || !loginResponse.authResponse) {
        return rejectWithValue('Facebook login was cancelled or failed')
      }

      const { accessToken, userID } = loginResponse.authResponse

      // Fetch user profile from Facebook Graph API
      const userProfile = await getFacebookUserProfile(accessToken)

      if (userProfile.error) {
        return rejectWithValue(userProfile.error.message)
      }

      const user: User = {
        id: userID,
        email: userProfile.email || `${userID}@facebook.com`,
        name: userProfile.name,
        avatar: userProfile.picture?.data?.url,
        provider: 'facebook' as const,
      }

      // Store token and user data
      localStorage.setItem('auth_token', accessToken)
      localStorage.setItem('user', JSON.stringify(user))

      return user
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Facebook login failed'
      return rejectWithValue(message)
    }
  }
)

export const loginWithApple = createAsyncThunk(
  'auth/loginWithApple',
  async (_, { rejectWithValue }) => {
    try {
      // Simulated Apple OAuth - replace with actual Apple Auth
      const appleClientId = import.meta.env.VITE_APPLE_CLIENT_ID
      console.log('Apple OAuth initiated with client ID:', appleClientId)

      const response = await simulateApiCall({
        id: crypto.randomUUID(),
        email: 'user@icloud.com',
        name: 'Apple User',
        avatar: 'https://ui-avatars.com/api/?name=Apple+User&background=000&color=fff',
        provider: 'apple' as const,
      })

      localStorage.setItem('auth_token', 'apple_oauth_token_' + Date.now())
      localStorage.setItem('user', JSON.stringify(response))

      return response
    } catch {
      return rejectWithValue('Apple login failed')
    }
  }
)

export const checkAuthStatus = createAsyncThunk(
  'auth/checkAuthStatus',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('user')

      if (token && userStr) {
        const user = JSON.parse(userStr) as User
        return user
      }

      return rejectWithValue('No active session')
    } catch {
      return rejectWithValue('Session check failed')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.error = null
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
    },
    clearError: (state) => {
      state.error = null
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
  },
  extraReducers: (builder) => {
    // Login with email
    builder
      .addCase(loginWithEmail.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginWithEmail.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(loginWithEmail.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

    // Register with email
    builder
      .addCase(registerWithEmail.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerWithEmail.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(registerWithEmail.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

    // Google login
    builder
      .addCase(loginWithGoogle.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

    // Facebook login
    builder
      .addCase(loginWithFacebook.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginWithFacebook.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(loginWithFacebook.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

    // Apple login
    builder
      .addCase(loginWithApple.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginWithApple.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(loginWithApple.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

    // Check auth status
    builder
      .addCase(checkAuthStatus.pending, (state) => {
        state.isLoading = true
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.user = null
      })
  },
})

export const { logout, clearError, setUser } = authSlice.actions
export default authSlice.reducer
