import Link from 'next/link'


export default function page() {

    const blogs= [
        {'slug': 'react', 'title': 'React is a js library'},
        {'slug': 'nextjs', 'title': 'Next.js is a react framework'},
        {'slug': 'javascript', 'title': 'JavaScript is a programming language'},
    ]
  return (
    <>
    <div>Blog Page</div>
    <ul>
        {blogs.map((item,index) => {
            
            return <Link key={index} href={`/blog/${item.slug}`} style={{padding:'12px',gap:'12px'}}>
                {item.slug}
            </Link>
        })}
    </ul>
    </>
  )
}
