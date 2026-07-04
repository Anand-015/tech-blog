import Link from 'next/link'
import Head from 'next/head'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found — Fieldnotes</title>
      </Head>
      <Layout>
        <div className="text-center py-20">
          <h1 className="font-serif text-2xl font-semibold text-ink-900 mb-2">Page not found</h1>
          <p className="text-ink-600 mb-6">The page you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="text-moss-600 hover:underline">
            Go back home
          </Link>
        </div>
      </Layout>
    </>
  )
}
