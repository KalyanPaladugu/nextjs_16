import Image from "next/image";
import Counter from "./components/Counter";
export default async function Home() {


  const fetchData= await fetch("https://jsonplaceholder.typicode.com/posts");
  const data= await fetchData.json();
  console.log("API Info",data);
  return (
    <div>
      <h1>Server Component</h1>
      <ul>
        {data.slice(0,10).map((item: any) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
     <Counter />
    </div>
  );
}
