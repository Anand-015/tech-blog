import Head from 'next/head'
import Link from 'next/link'
import { QueryClient, dehydrate } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { fetchPostById } from '../../lib/api'
import { usePost } from '../../lib/queries'

export async function getServerSideProps({ params }) {
  const queryClient = new QueryClient()

  try {
    await queryClient.prefetchQuery({
      queryKey: ['post', params.id],
      queryFn: () => fetchPostById(params.id),
    })
  } catch {
    // usePost() on the client will surface the error state if this fails.
  }

  return {
    props: {
      dehydratedState: dehydrate(queryClient),
      id: params.id,
    },
  }
}

export default function PostPage({ id }) {
  const { data: post, isLoading, isError } = usePost(id)

  return (
    <>
      <Head>
        <title>{post ? `${post.title} — Fieldnotes` : 'Fieldnotes'}</title>
        <meta name="description" content={post?.excerpt || 'A post on Fieldnotes.'} />
        <meta property="og:title" content={post?.title || 'Fieldnotes'} />
        <meta property="og:description" content={post?.excerpt || ''} />
        <meta property="og:type" content="article" />
      </Head>

      <Layout>
        <Link href="/" className="text-sm text-moss-600 hover:underline mb-6 inline-block">
          ← Back to all posts
        </Link>

        {isError ? (
          <p className="text-red-600" role="alert">
            Couldn&apos;t load this post right now. Please try again shortly.
          </p>
        ) : isLoading || !post ? (
          <p className="text-ink-400" role="status">
            Loading post…
          </p>
        ) : (
          <article>
            <h1 className="font-serif text-3xl font-semibold text-ink-900 mb-2">{post.title}</h1>
            <p className="text-sm text-ink-400 mb-6">{post.author}</p>
            {post.image && (
              <div className="mb-8 overflow-hidden rounded-lg border border-ink-200 shadow-sm max-h-[400px]">
                <img
                  src={post.image}
                  alt=""
                  className="w-full h-full object-cover aspect-video hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
            )}
            <div className="prose-content text-ink-800 text-base leading-relaxed">
              <p>{post.body}</p>
            </div>
          </article>
        )}
      </Layout>
    </>
  )
}
