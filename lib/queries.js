import { useQuery } from '@tanstack/react-query'
import { fetchPosts, fetchPostById } from './api'

export function usePosts(initialData) {
  return useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    initialData,
    staleTime: 60 * 1000,
  })
}

export function usePost(id, initialData) {
  return useQuery({
    queryKey: ['post', id],
    queryFn: () => fetchPostById(id),
    initialData,
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  })
}
