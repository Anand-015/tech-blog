import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-ink-200 bg-ink-50/90 backdrop-blur sticky top-0 z-40">
      <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-ink-900 hover:text-moss-600 transition-colors"
        >
          Fieldnotes
        </Link>
        <nav aria-label="Primary">
          <Link
            href="/"
            className="text-sm font-medium text-ink-600 hover:text-ink-900 transition-colors"
          >
            All posts
          </Link>
        </nav>
      </div>
    </header>
  )
}
