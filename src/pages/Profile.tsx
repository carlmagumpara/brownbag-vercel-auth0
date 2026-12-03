import { useAuth0 } from '@auth0/auth0-react'

function Profile() {
  const { user } = useAuth0()

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-4 px-6 py-16 text-left">
      <p className="text-sm font-medium uppercase tracking-widest text-black/50 dark:text-white/50">
        Protected route
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Profile</h1>

      <div className="flex items-center gap-4 rounded-lg border border-black/10 bg-black/5 p-4 dark:border-white/15 dark:bg-white/5">
        {user?.picture ? (
          <img
            src={user.picture}
            alt=""
            referrerPolicy="no-referrer"
            className="size-14 rounded-full"
          />
        ) : null}
        <div className="flex flex-col gap-1">
          <span className="text-base font-medium">{user?.name}</span>
          <span className="text-sm text-black/60 dark:text-white/60">
            {user?.email}
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-black/50 dark:text-white/50">Subject</dt>
        <dd className="truncate font-mono">{user?.sub}</dd>
        <dt className="text-black/50 dark:text-white/50">Email verified</dt>
        <dd>{user?.email_verified ? 'yes' : 'no'}</dd>
      </dl>

      <p className="text-base leading-relaxed">
        Only signed-in users can see this page. Visiting it while logged out
        redirects to Auth0 Universal Login and then returns here.
      </p>
    </section>
  )
}

export default Profile
