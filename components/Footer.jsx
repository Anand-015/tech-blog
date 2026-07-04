export default function Footer() {
  return (
    <footer className="border-t border-ink-200 mt-16">
      <div className="max-w-3xl mx-auto px-5 py-8 text-sm text-ink-400 flex flex-col sm:flex-row justify-between gap-2">
        <p>Fieldnotes — a blog built with Next.js, Tailwind CSS, and React Query.</p>
        <p>&copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
