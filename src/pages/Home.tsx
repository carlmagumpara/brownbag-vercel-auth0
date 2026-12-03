function Dashboard() {
  return (
    <section className="mx-auto flex max-w-xl flex-col gap-4 px-6 py-16 text-left">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-base leading-relaxed">
        This page is rendered by React Router and styled with Tailwind CSS
        utility classes.
      </p>
      <div className="rounded-lg border border-black/10 bg-black/5 p-4 font-mono text-sm dark:border-white/15 dark:bg-white/5">
        <code>&lt;Route path="/" element=&#123;&lt;Dashboard /&gt;&#125; /&gt;</code>
      </div>
    </section>
  )
}

export default Dashboard
