import { useAuth0 } from '@auth0/auth0-react'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router'

type Props = {
  children: ReactNode
}

function ProtectedRoute({ children }: Props) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0()
  const location = useLocation()

  useEffect(() => {
    if (isLoading || isAuthenticated) return

    void loginWithRedirect({
      appState: {
        returnTo: location.pathname + location.search + location.hash,
      },
    })
  }, [
    isAuthenticated,
    isLoading,
    loginWithRedirect,
    location.hash,
    location.pathname,
    location.search,
  ])

  if (isLoading || !isAuthenticated) {
    return (
      <section className="mx-auto max-w-xl px-6 py-16 text-left">
        <p className="text-sm text-black/60 dark:text-white/60">
          Checking your session…
        </p>
      </section>
    )
  }

  return <>{children}</>
}

export default ProtectedRoute
