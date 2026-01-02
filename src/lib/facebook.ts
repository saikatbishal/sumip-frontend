// Facebook SDK Types
declare global {
  interface Window {
    FB: FB.FacebookStatic
    fbAsyncInit: () => void
  }
}

declare namespace FB {
  interface FacebookStatic {
    init(params: InitParams): void
    login(callback: (response: LoginResponse) => void, params?: LoginParams): void
    logout(callback: (response: unknown) => void): void
    getLoginStatus(callback: (response: LoginResponse) => void): void
    api(
      path: string,
      params: Record<string, string>,
      callback: (response: UserResponse) => void
    ): void
  }

  interface InitParams {
    appId: string
    cookie?: boolean
    xfbml?: boolean
    version: string
  }

  interface LoginParams {
    scope?: string
    return_scopes?: boolean
  }

  interface LoginResponse {
    status: 'connected' | 'not_authorized' | 'unknown'
    authResponse?: AuthResponse
  }

  interface AuthResponse {
    accessToken: string
    expiresIn: number
    reauthorize_required_in?: number
    signedRequest: string
    userID: string
  }

  interface UserResponse {
    id: string
    name: string
    email?: string
    picture?: {
      data: {
        url: string
        width: number
        height: number
      }
    }
    error?: {
      message: string
      type: string
      code: number
    }
  }
}

// Check if SDK is already initialized
let isSDKInitialized = false
let initializationPromise: Promise<void> | null = null

/**
 * Load the Facebook SDK script
 */
export const loadFacebookSDK = (): Promise<void> => {
  if (initializationPromise) {
    return initializationPromise
  }

  initializationPromise = new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.FB) {
      isSDKInitialized = true
      resolve()
      return
    }

    // Set up the async init callback
    window.fbAsyncInit = () => {
      const appId = import.meta.env.VITE_FACEBOOK_APP_ID

      if (!appId) {
        reject(new Error('Facebook App ID not configured'))
        return
      }

      window.FB.init({
        appId,
        cookie: true,
        xfbml: true,
        version: 'v22.0', // Use latest stable version as of 2025
      })

      isSDKInitialized = true
      resolve()
    }

    // Load the SDK script
    const script = document.createElement('script')
    script.id = 'facebook-jssdk'
    script.src = 'https://connect.facebook.net/en_US/sdk.js'
    script.async = true
    script.defer = true
    script.crossOrigin = 'anonymous'

    script.onerror = () => {
      reject(new Error('Failed to load Facebook SDK'))
    }

    // Insert before the first script tag
    const firstScript = document.getElementsByTagName('script')[0]
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript)
    } else {
      document.head.appendChild(script)
    }
  })

  return initializationPromise
}

/**
 * Ensure SDK is loaded before making calls
 */
const ensureSDKLoaded = async (): Promise<void> => {
  if (!isSDKInitialized) {
    await loadFacebookSDK()
  }
}

/**
 * Get current Facebook login status
 */
export const getFacebookLoginStatus = async (): Promise<FB.LoginResponse> => {
  await ensureSDKLoaded()

  return new Promise((resolve) => {
    window.FB.getLoginStatus((response) => {
      resolve(response)
    })
  })
}

/**
 * Initiate Facebook login with popup
 * Must be called directly from a user interaction (click)
 */
export const facebookLogin = async (
  scope = 'public_profile,email'
): Promise<FB.LoginResponse> => {
  await ensureSDKLoaded()

  return new Promise((resolve) => {
    window.FB.login(
      (response) => {
        resolve(response)
      },
      { scope, return_scopes: true }
    )
  })
}

/**
 * Logout from Facebook
 */
export const facebookLogout = async (): Promise<void> => {
  await ensureSDKLoaded()

  return new Promise((resolve) => {
    window.FB.logout(() => {
      resolve()
    })
  })
}

/**
 * Get user profile data from Facebook Graph API
 */
export const getFacebookUserProfile = async (
  accessToken: string
): Promise<FB.UserResponse> => {
  await ensureSDKLoaded()

  return new Promise((resolve) => {
    window.FB.api(
      '/me',
      { fields: 'id,name,email,picture.width(200).height(200)', access_token: accessToken },
      (response) => {
        resolve(response)
      }
    )
  })
}

export type { FB }
