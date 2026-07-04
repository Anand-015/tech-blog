// Swap this to your own mockapi.io endpoint by setting NEXT_PUBLIC_API_URL
// in .env.local — see README for setup steps. JSONPlaceholder is used as the
// default so the app works out of the box with zero configuration.
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://6a48aa77a033dcb98d64c372.mockapi.io/posts'

function normalizePost(raw, index) {
  // Normalizes both JSONPlaceholder's shape ({id, title, body, userId}) and
  // a typical mockapi.io shape ({id, title, content, author, createdAt}).
  return {
    id: raw.id !== undefined && raw.id !== null ? String(raw.id) : (index !== undefined ? String(index) : 'undefined'),
    title: raw.title || 'Untitled post',
    excerpt: (raw.excerpt || raw.body || raw.content || '').slice(0, 160),
    body: raw.body || raw.content || '',
    author: raw.author || `Author ${raw.userId ?? ''}`.trim() || 'Unknown author',
    createdAt: raw.createdAt || null,
    image: raw.image || null,
  }
}

export async function fetchPosts() {
  const res = await fetch(API_URL)
  if (!res.ok) {
    throw new Error(`Failed to fetch posts (${res.status})`)
  }
  const data = await res.json()
  return Array.isArray(data) ? data.map((item, index) => normalizePost(item, index)) : []
}

export async function fetchPostById(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`)
    if (res.ok) {
      const data = await res.json()
      if (data && (data.id !== undefined && data.id !== null)) {
        return normalizePost(data)
      }
    }
  } catch (err) {
    // If fetching individual post fails, fall back to fetching all posts
  }

  // Fallback: fetch all posts and find the one matching the id
  const posts = await fetchPosts()
  const post = posts.find((p) => p.id === String(id))
  if (!post) {
    throw new Error(`Failed to fetch post ${id}`)
  }
  return post
}
