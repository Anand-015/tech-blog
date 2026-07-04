import { useState } from 'react'
import { QueryClientProvider, QueryClient, HydrationBoundary } from '@tanstack/react-query'
import Head from 'next/head'
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={pageProps.dehydratedState}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta charSet="utf-8" />
        </Head>
        <Component {...pageProps} />
      </HydrationBoundary>
    </QueryClientProvider>
  )
}
