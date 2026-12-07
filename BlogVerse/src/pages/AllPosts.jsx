import React, { useEffect, useState } from 'react'
import { Query } from 'appwrite'
import appwriteService from "../appwrite/config"
import { Container, PostCard } from '../components'

const PAGE_SIZE = 6

function AllPosts() {
    const [posts, setPosts] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [page, setPage] = useState(1)

    // Typing ruk jaye tab search chalao (400ms debounce)
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim())
            setPage(1)
        }, 400)
        return () => clearTimeout(timer)
    }, [search])

    // Page ya search badle to posts fetch karo
    useEffect(() => {
        let cancelled = false
        setLoading(true)

        const queries = [
            Query.orderDesc('$createdAt'),
            Query.limit(PAGE_SIZE),
            Query.offset((page - 1) * PAGE_SIZE),
        ]
        if (debouncedSearch) {
            queries.push(Query.search('title', debouncedSearch))
        }

        appwriteService.getPosts(queries).then((res) => {
            if (cancelled) return
            setPosts(res ? res.documents : [])
            setTotal(res ? res.total : 0)
            setLoading(false)
        })

        return () => { cancelled = true }
    }, [page, debouncedSearch])

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

    const goToPage = (p) => {
        setPage(p)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="w-full min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100">
            {/* Page header */}
            <div className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
                <Container>
                    <div className="py-12 text-center">
                        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
                            Browse everything
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
                            All <span className="text-yellow-300">Posts</span>
                        </h1>
                        {!loading && (
                            <p className="mt-3 text-white/80">
                                {total} {total === 1 ? 'post' : 'posts'} found
                            </p>
                        )}

                        {/* Search */}
                        <div className="mx-auto mt-8 max-w-xl">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search posts by title..."
                                className="w-full rounded-full bg-white px-6 py-3 text-gray-800 shadow-lg outline-none ring-yellow-300 focus:ring-4"
                            />
                        </div>
                    </div>
                </Container>
            </div>

            {/* Posts grid */}
            <div className="py-12">
                <Container>
                    {loading ? (
                        <div className="py-20 text-center text-gray-500">Loading posts...</div>
                    ) : posts.length === 0 ? (
                        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                            <h2 className="text-2xl font-bold text-gray-700">
                                {debouncedSearch ? 'No posts match your search' : 'No posts yet'}
                            </h2>
                            <p className="mt-2 text-gray-500">
                                {debouncedSearch ? 'Try a different keyword.' : 'Be the first to share something.'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post.$id} {...post} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {!loading && totalPages > 1 && (
                        <div className="mt-12 flex items-center justify-center gap-4">
                            <button
                                onClick={() => goToPage(page - 1)}
                                disabled={page === 1}
                                className="rounded-full bg-white px-5 py-2 font-semibold text-indigo-600 shadow transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                            >
                                ← Prev
                            </button>
                            <span className="text-sm font-medium text-gray-700">
                                Page {page} of {totalPages}
                            </span>
                            <button
                                onClick={() => goToPage(page + 1)}
                                disabled={page === totalPages}
                                className="rounded-full bg-white px-5 py-2 font-semibold text-indigo-600 shadow transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                            >
                                Next →
                            </button>
                        </div>
                    )}
                </Container>
            </div>
        </div>
    )
}

export default AllPosts