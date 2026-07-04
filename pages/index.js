import { useState, useMemo } from 'react'
import Head from 'next/head'
import { QueryClient, dehydrate } from '@tanstack/react-query'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import PostList from '../components/PostList'
import { fetchPosts } from '../lib/api'
import { usePosts } from '../lib/queries'

export async function getServerSideProps() {
  const queryClient = new QueryClient()

  try {
    await queryClient.prefetchQuery({ queryKey: ['posts'], queryFn: fetchPosts })
  } catch {
    // Swallow fetch errors here — the client-side React Query call in
    // usePosts() will retry and surface any error in the UI instead.
  }

  return {
    props: {
      dehydratedState: dehydrate(queryClient),
    },
  }
}

export default function HomePage() {
  const { data: posts = [], isLoading, isError } = usePosts()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return posts
    const term = search.trim().toLowerCase()
    return posts.filter(
      (post) => post.title.toLowerCase().includes(term) || post.excerpt.toLowerCase().includes(term)
    )
  }, [posts, search])

  return (
    <>
      <Head>
        <title>Fieldnotes — A blog built with Next.js</title>
        <meta
          name="description"
          content="Fieldnotes is a server-rendered blog built with Next.js, Tailwind CSS, and React Query."
        />
        <meta property="og:title" content="Fieldnotes — A blog built with Next.js" />
        <meta
          property="og:description"
          content="A server-rendered blog built with Next.js, Tailwind CSS, and React Query."
        />
        <meta property="og:type" content="website" />
      </Head>

      <Layout>
        <h1 className="font-serif text-3xl font-semibold text-ink-900 mb-2">Fieldnotes</h1>
        <p className="text-ink-600 mb-8">Short, honest posts on building things well.</p>

        <SearchBar value={search} onChange={setSearch} resultCount={filtered.length} />

        {isError ? (
          <p className="text-red-600" role="alert">
            Couldn&apos;t load posts right now. Please try again shortly.
          </p>
        ) : isLoading ? (
          <p className="text-ink-400" role="status">
            Loading posts…
          </p>
        ) : (
          <PostList posts={filtered} />
        )}
      </Layout>
    </>
  )
}
