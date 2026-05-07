"use client";
import { get } from "http";
import { useState,useEffect } from "react";

type Post = {
    id: number;
    name: string;
    category: string;
} 
export default  function HomePage() {
 const [posts, setPosts] = useState<Post[]>([]);
 const [name, setName] = useState("");
 const [category, setCategory] = useState("");
    
 async function getPosts() {
    const response = await fetch("http://localhost:3000/api/posts");
    const data = await response.json();
    setPosts(data);

    console.log(data);
 }
useEffect(() => {
    getPosts();
}, []);
 async function addData(e:any) {
    e.preventDefault();
    const newPost = { name, category };
    const response = await fetch("http://localhost:3000/api/posts", { 
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPost)
     });
    // const data = await response.json();
    // setPosts([...posts, data]);
    setName("");
    setCategory("");
    getPosts();
 }
 return(
    <div>
        <h1>Posts form GET API</h1>
        <button onClick={getPosts}>Get Posts</button>
        <form onSubmit={addData}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br />
                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                <br />
               <button type="submit">Add Post</button>
                
            </form>
           
            <ul>
                {posts.map(post => (
                    <li key={post.id}>{post.category}</li>
                ))}
            </ul>
        </div>
    )
}