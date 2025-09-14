import React from 'react'
import { useDispatch } from 'react-redux'
import { likePost, dislikePost } from '../features/posts/postsSlice'

export default function Post({ post }) {
  const dispatch = useDispatch()

  return (
    <div className="p-4 border rounded mb-4 flex justify-between items-center">
      <div>
        <h2 className="font-bold">{post.title}</h2>
        <p>Likes: {post.likes} | Dislikes: {post.dislikes}</p>
      </div>
      <div className="flex gap-2">
        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={()=>dispatch(likePost(post.id))}>Like</button>
        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={()=>dispatch(dislikePost(post.id))}>Dislike</button>
      </div>
    </div>
  )
}
