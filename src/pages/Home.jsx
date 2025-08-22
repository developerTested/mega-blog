import React, { useEffect, useState } from 'react'
import { Container, PostCard } from '../components'
import postService from '../appwrite/postService'
import authService from '../appwrite/authService'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from '../redux/slices/authSlice'

export default function Home() {
    const [posts, setPosts] = useState([])

    const authStatus = useSelector((state) => state.auth.status);

    const dispatch = useDispatch();

    useEffect(() => {

        authService.getCurrentUser()
            .then((userData) => {
                if (userData) {
                    dispatch(login(userData))
                } else {
                    dispatch(logout())
                }
            })
            .catch((err) => toast.error(err?.message))

        postService.getAllPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })

        return () => {
            setPosts([]);
        }
    }, [authStatus])

    if (!authStatus) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold hover:text-gray-500">
                                Login to read Posts!
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }


    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold hover:text-gray-500">
                                No Posts yet!
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}