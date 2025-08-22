import React from 'react'
import { Container, PostForm } from '../components'

export default function AddPost() {
  return (
    <div className='py-8'>
      <Container>
        <div className="text-lg font-semibold mb-4">
          Create a new Post
        </div>
        <PostForm />
      </Container>
    </div>
  )
}