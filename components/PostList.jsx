import PostCard from './PostCard'

export default function PostList({ posts }) {
  if (posts.length === 0) {
    return (
      <p className="text-ink-400 py-10 text-center" role="status">
        No posts match your search.
      </p>
    )
  }

  return (
    <ul className="divide-y-0">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  )
}
