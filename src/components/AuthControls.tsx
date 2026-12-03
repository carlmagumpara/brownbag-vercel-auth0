import { useAuth0 } from '@auth0/auth0-react'

function AuthControls() {
  const { isLoading, isAuthenticated, user, loginWithRedirect, logout } =
    useAuth0()

  if (isLoading) {
    return (
      <span className="text-xs text-black/50 dark:text-white/50">
        Checking session…
      </span>
    )
  }

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={() => void loginWithRedirect()}
        className="rounded-md bg-black px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
      >
        Log in
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {user?.picture ? (
        <img
          src={user.picture}
          alt=""
          referrerPolicy="no-referrer"
          className="size-7 rounded-full"
        />
      ) : null}
      <span className="max-w-40 truncate text-sm font-medium">
        {user?.name ?? user?.email}
      </span>
      <button
        type="button"
        onClick={() =>
          void logout({ logoutParams: { returnTo: window.location.origin } })
        }
        className="rounded-md border border-black/15 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
      >
        Log out
      </button>
    </div>
  )
}

export default AuthControls
