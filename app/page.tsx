

export default async function Home() {

  const res= await fetch("http://localhost:3000/api/posts");
  const data= await res.json();
  console.log(data);
  return (
    <div>
      <ul>
        {data.map((item: any) => (
          <li key={item.id}>{item.name} - {item.category}</li>
        ))}
      </ul>
    </div>
  );
}
