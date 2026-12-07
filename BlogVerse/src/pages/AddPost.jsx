import React from 'react'
import { Container, PostForm } from '../components'

function AddPost() {
    return (
        <div className="w-full min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100">
            {/* Page header */}
            <div className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
                <Container>
                    <div className="py-12 text-center">
                        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
                            Share your ideas
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
                            Create a <span className="text-yellow-300">New Post</span>
                        </h1>
                        <p className="mt-3 text-white/80">
                            Write, add a featured image, and publish for everyone to read.
                        </p>
                    </div>
                </Container>
            </div>

            {/* Form card */}
            <div className="py-12">
                <Container>
                    <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-lg md:p-10">
                        <PostForm />
                    </div>
                </Container>
            </div>
        </div>
    )
}

export default AddPost