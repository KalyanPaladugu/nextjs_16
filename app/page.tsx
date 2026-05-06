interface Posts {
  id: number;
  title: string;
  body: string;
}

export default async function Home() {
  const fetchData = await fetch("https://jsonplaceholder.typicode.com/posts",{cache: "no-store"});
  if(!fetchData.ok){
    throw new Error("Failed to fetch data");
  }
  const data: Posts[] = await fetchData.json();
 

  return (
    <div>
      <h1>Fetch data by server</h1>
      <ul>
        {data.slice(0, 10).map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
