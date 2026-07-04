import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 max-w-3xl mx-auto w-full px-5 py-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}
