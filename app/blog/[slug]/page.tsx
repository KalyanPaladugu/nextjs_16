import React from 'react'

interface BlogPageProps{
    params:{
        slug:string
    }
}

    const blogData:Record<string, { title: string; content: string }> = {
        nextjs: {
            title: "Next.js is a react framework",
            content: "Next.js is a react framework that provides server-side rendering and static site generation capabilities. It is built on top of React and allows developers to create fast and scalable web applications with ease."
        },
        react: {
            title: "React is a js library",
            content: "React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage the state of their applications efficiently. React is widely used for building web applications and has a large ecosystem of tools and libraries."  
    },
        javascript: {
            title: "JavaScript is a programming language",
            content: "JavaScript is a programming language that is commonly used to create interactive effects within web browsers. It is a versatile language that can be used for both client-side and server-side development. JavaScript is an essential part of web development and is supported by all modern web browsers."
        }
    }

    export default async function BlogPage({ params }: BlogPageProps) {
        const { slug } = await params;
        const blogPost = blogData[slug];

        if (!blogPost) {
            return <div>Blog post not found</div>;
        }

        return (
            <div>
                <h1>{blogPost.title}</h1>
                <p>{blogPost.content}</p>
            </div>
        );
    }

