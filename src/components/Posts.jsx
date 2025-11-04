import React, { useEffect, useState } from 'react'

const BASE_URL = "https://jsonplaceholder.typicode.com/posts"

// fetching data before introducing axios
// Down below is the code .....pushed at 10:30 probably.

function Posts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch(BASE_URL);
                
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`)
                }
                const data = await response.json();
                // console.log(data);

                setPosts(data);

            } catch (err) {
               setError(err.message) 
            }
        }
        fetchPosts();
    }, []);

    if (error) return <p>Error: {error}</p>;
    if (posts.length === 0) return <p>Loading Posts</p>
  return (
    <div className='m-6'>
        <h2 className='mt-5 text-center text-3xl text-blue-400'>Posts List</h2>
        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {posts.map((post) => (
                <li key={post.id}>
                    <h3 className='text-2xl text-blue-300'>{post.title}</h3>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Posts