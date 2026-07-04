export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="mb-8">
      <label htmlFor="post-search" className="block text-sm font-medium text-ink-600 mb-2">
        Search posts
      </label>
      <input
        id="post-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or content…"
        className="w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-moss-600 focus:border-moss-600"
        aria-describedby="search-result-count"
      />
      <p id="search-result-count" className="mt-2 text-xs text-ink-400" aria-live="polite">
        {resultCount} {resultCount === 1 ? 'post' : 'posts'} found
      </p>
    </div>
  )
}
