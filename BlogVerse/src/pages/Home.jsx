import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config";
import { Container, PostCard } from '../components'

function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    const Hero = () => (
        <section className="relative overflow-hidden bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <Container>
                <div className="relative z-10 py-20 text-center">
                    <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
                        Welcome to BlogVerse
                    </span>
                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">
                        Read, Write & <span className="text-yellow-300">Share Ideas</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
                        Discover stories, tutorials and thoughts from our community. Start reading or publish your own post today.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <a
                            href="#latest"
                            className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-600 shadow-lg transition hover:scale-105 hover:shadow-xl"
                        >
                            Explore Posts
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    )

    if (posts.length === 0) {
        return (
            <div className="w-full min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900">
                <Hero />
                <div className="flex min-h-[40vh] items-center justify-center py-8 dark:bg-black">
                    <Container>
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-gray-700 dark:text-white md:text-3xl">
                                Login to read posts
                            </h2>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">
                                Sign in to see the latest posts.
                            </p>
                        </div>
                    </Container>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900">
            <Hero />
            <div id="latest" className="py-12 dark:bg-black">
                <Container>
                    <h2 className="mb-8 text-center text-3xl font-bold text-gray-800 dark:text-white">
                        Latest Posts
                    </h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => (
                            <PostCard key={post.$id} {...post} />
                        ))}
                    </div>
                </Container>
            </div>
        </div>
    )
}

export default Home