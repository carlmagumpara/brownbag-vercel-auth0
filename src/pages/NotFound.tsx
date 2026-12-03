import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col gap-4 px-6 py-16 text-left">
      <p className="text-sm font-medium uppercase tracking-widest text-black/50 dark:text-white/50">
        404
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <Link
        to="/"
        className="w-fit rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
      >
        Back home
      </Link>
    </section>
  )
}

export default NotFound
