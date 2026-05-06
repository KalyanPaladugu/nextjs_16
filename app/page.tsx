import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Home page</h1>
      <Image src='/logo.jpg' alt="Logo" width={300} height={300}   />
    </div>
  );
}
