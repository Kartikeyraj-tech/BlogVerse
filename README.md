# Mega Blog

Mega Blog is a full-stack blogging platform where users can create an account, write posts, edit their own posts, and comment on other posts.

## Features

- Sign up and log in with email and password
- Logged-in users can create, edit, and delete their posts
- Each post has a title, slug, and content
- Users can comment on posts
- Protected routes (`/all-posts`, `/add-post`, `/edit-post/:slug`) are available only to logged-in users
- Public post reading (`/post/:slug`) without login
- Auth state managed with Redux
- Backend powered by Appwrite (Authentication, Databases, Storage)

## Tech Stack

- **Frontend:** React, Vite, React Router DOM
- **State Management:** Redux Toolkit (`react-redux`)
- **Styling:** Tailwind CSS
- **Backend / BaaS:** Appwrite (Authentication, Databases, Storage)

## Project Structure

```
src/
├── appwrite/
│   ├── auth.js          # Authentication service
│   └── config.js        # Posts, comments, and storage service
├── components/          # Header, Footer, AuthLayout, Login, Signup, etc.
├── pages/
│   ├── Home.jsx
│   ├── AllPosts.jsx
│   ├── AddPost.jsx
│   ├── EditPost.jsx
│   ├── Post.jsx
│   ├── Login.jsx
│   └── Signup.jsx
├── store/
│   ├── store.js
│   └── authSlice.js
├── App.jsx
└── main.jsx
```

## Appwrite Setup

1. Create a project on [Appwrite Cloud](https://cloud.appwrite.io).
2. In **Auth**, enable the Email/Password method.
3. In **Databases**, create a database with these collections:
   - `posts`: `title`, `content`, `slug`, `featuredImage`, `userId`, `status`
   - `comments`: `postId`, `userId`, `content`
4. Create a **Storage** bucket for featured images.
5. Set collection permissions so logged-in users can create and comment, and only the author can update or delete their own posts.

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_posts_collection_id
VITE_APPWRITE_COMMENTS_COLLECTION_ID=your_comments_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/mega-blog.git
cd mega-blog

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Available Scripts

- `npm run dev`: starts the development server
- `npm run build`: creates a production build
- `npm run preview`: previews the production build

## Future Improvements

- Post search and category filter

## License

MIT

**Your Name**
- GitHub: [@Kartikeyraj-tech](https://github.com/Kartikeyraj-tech)
