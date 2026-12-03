import { Auth0Provider } from '@auth0/auth0-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'

const domain = import.meta.env.VITE_AUTH0_DOMAIN
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID

// The Vercel Auth0 integration registers `<origin>/auth/callback` as the
// allowed callback URL for every deployment, so the redirect must include that
// path. Using the runtime origin keeps preview deployments working too.
const redirectUri = `${window.location.origin}/auth/callback`

type Props = {
  children: ReactNode
}

/**
 * Wraps the app in the Auth0 provider and keeps React Router in sync after
 * Auth0 redirects back to the app.
 */
function Auth0ProviderWithNavigate({ children }: Props) {
  const navigate = useNavigate()

  if (!domain || !clientId) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-left">
        <h1 className="text-2xl font-semibold tracking-tight">
          Auth0 is not configured
        </h1>
        <p className="mt-2 text-sm leading-relaxed">
          Add <code className="font-mono">VITE_AUTH0_DOMAIN</code> and{' '}
          <code className="font-mono">VITE_AUTH0_CLIENT_ID</code> to{' '}
          <code className="font-mono">.env.local</code> (values from your Auth0
          Single Page Application), then restart the dev server.
        </p>
      </div>
    )
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      // Persist the session across reloads. For stricter security, switch to
      // "memory" and tokens will be discarded when the tab is refreshed.
      cacheLocation="localstorage"
      useRefreshTokens
      authorizationParams={{
        redirect_uri: redirectUri,
        scope: 'openid profile email',
      }}
      onRedirectCallback={(appState) => {
        navigate(appState?.returnTo ?? '/', { replace: true })
      }}
    >
      {children}
    </Auth0Provider>
  )
}

export default Auth0ProviderWithNavigate
