import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import appwriteService from '../appwrite/config'

function Comments({ postId }) {
    const [comments, setComments] = useState([])
    const [text, setText] = useState('')
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    const authStatus = useSelector((state) => state.auth.status)
    const userData = useSelector((state) => state.auth.userData)

    useEffect(() => {
        let cancelled = false
        setLoading(true)
        appwriteService.getComments(postId).then((res) => {
            if (cancelled) return
            setComments(res ? res.documents : [])
            setLoading(false)
        })
        return () => { cancelled = true }
    }, [postId])

    const submitHandler = async (e) => {
        e.preventDefault()
        const content = text.trim()
        if (!content || !userData) return

        setSubmitting(true)
        const comment = await appwriteService.addComment({
            postId,
            userId: userData.$id,
            userName: userData.name,
            content,
        })
        if (comment) {
            setComments((prev) => [comment, ...prev])
            setText('')
            toast.success('Comment added')
        } else {
            toast.error('Comment save nahi hua')
        }
        setSubmitting(false)
    }

    const deleteHandler = async (commentId) => {
        const ok = await appwriteService.deleteComment(commentId)
        if (ok) {
            setComments((prev) => prev.filter((c) => c.$id !== commentId))
            toast.success('Comment deleted')
        } else {
            toast.error('Delete nahi ho paya')
        }
    }

    return (
        <section className="mt-12 rounded-2xl bg-white p-6 shadow-lg md:p-8">
            <h2 className="mb-6 text-2xl font-bold text-gray-800">
                Comments <span className="text-indigo-600">({comments.length})</span>
            </h2>

            {authStatus ? (
                <form onSubmit={submitHandler} className="mb-8">
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Share your thoughts..."
                        rows={3}
                        maxLength={1000}
                        className="w-full resize-none rounded-xl border border-gray-200 p-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    />
                    <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs text-gray-400">{text.length}/1000</span>
                        <button
                            type="submit"
                            disabled={submitting || !text.trim()}
                            className="rounded-full bg-linear-to-r from-indigo-600 to-pink-500 px-6 py-2 font-semibold text-white shadow transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? 'Posting...' : 'Post Comment'}
                        </button>
                    </div>
                </form>
            ) : (
                <p className="mb-8 rounded-xl bg-gray-50 p-4 text-gray-600">
                    <Link to="/login" className="font-semibold text-indigo-600 hover:underline">Login</Link> karke comment karein.
                </p>
            )}

            {loading ? (
                <p className="text-gray-500">Loading comments...</p>
            ) : comments.length === 0 ? (
                <p className="text-gray-500">Till now no one else commented on this post. You are the first person who comment on this post</p>
            ) : (
                <ul className="space-y-4">
                    {comments.map((c) => (
                        <li key={c.$id} className="rounded-xl bg-gray-50 p-4">
                            <div className="mb-2 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-pink-500 font-bold text-white">
                                        {c.userName?.charAt(0).toUpperCase() || '?'}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">{c.userName}</p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(c.$createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                {userData && userData.$id === c.userId && (
                                    <button
                                        onClick={() => deleteHandler(c.$id)}
                                        className="text-sm text-red-500 hover:underline"
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                            <p className="whitespace-pre-wrap text-gray-700">{c.content}</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Comments