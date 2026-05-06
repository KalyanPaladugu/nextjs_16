
interface Post {
 
  id: number;
  title: string;
  body: string;
}


export default async function Home() {

  const data =await fetch('https://jsonplaceholder.typicode.com/posts/1',
    {cache: "no-store", 
      next: { revalidate: 5 } });
  const json: Post[] = await data.json();
  console.log(json);
  return (
    <div>
      <h1>Static Rendering </h1>
      <h4>{json.title} (Dynamic rendering)</h4>
    </div>
  );
}
