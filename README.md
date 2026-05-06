- What is App Router
    - In the App Router, the hierarchy of your folders in the app/ directory directly defines your URL paths. Every route is a folder, and the UI for that route is defined by a special page.tsx file inside that folder

## Routing Structure

This project utilizes the **Next.js App Router**. Routing is defined by the directory structure within the `app/` folder.

| URL Path | Folder Structure | Component File |
| :------- | :--------------- | :------------- |
| `/` | `app/` | `page.tsx` |
| `/about` | `app/about/` | `page.tsx` |
| `/dashboard/settings` | `app/dashboard/settings/` | `page.tsx` |

> **Note:** Each `page.tsx` file represents the unique UI for its respective route.

- `layout.tsx` use
    - `layout.tsx` is Used to create shared UI across multiple pages (like your header and footer). It does not re-render when navigating between sibling pages, making the app feel faster.
- difference between app routing and page routing
 - Pages Router: Everything is a Client Component by default. Data is fetched using special functions like getServerSideProps or getStaticProps, and then passed down to the component.
 - App Router: Everything is a Server Component by default. Data is fetched directly inside the component using async/await. This results in zero JavaScript being sent to the client for static parts of your UI.
 - `Link` component can be used for navigation instead of anchor element `<a href="/about" />`. Link element without reload the page it will update ui
 - for conditional rendering we can prefer `router.push('/')` from  `useRouter()` and it should import from `next/navigation`;

 #### Dynamic Routes


 #### Image Optimization and SEO

 - If you want to use extern website images need to configure `net.config.ts` file 
 - Need to add domain list in images object
 ```
 const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["ww.com"],
  },
};
```
##### Client VS Server Components

- In nextjs default component is server components. IF you want to write client side operation at the top of component need to mention "use client"
- Static UI can be create using server components and customer interaction(forms,models, hooks usage) is needed then prefer client component

- Pattern mixing    
    - import client compone tin server component
- We can import client component in server component 
- `Counter.tsx`
```
"use client"; // This is the boundary

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count is: {count}
    </button>
  );
}
```
- server component `page.ts`
```
import Counter from "./Counter"; // Regular import works here

export default function Page() {
  return (
    <div>
      <h1>Welcome to my Server Page</h1>
      <p>This text is rendered on the server.</p>
      
      {/* The Client Component is "hydrated" in the browser */}
      <Counter />
    </div>
  );
}
```
- We can't import server component in client component
- Because a Client Component is rendered in the browser, it cannot "run" a Server Component, which requires a server environment to fetch data or access file systems. However, there is a very important pattern that allows you to nest them using Props.

```
"use client";

import MyServerComponent from "./MyServerComponent"; // ❌ DO NOT DO THIS

export default function MyClientComponent() {
  return (
    <div>
      <MyServerComponent /> 
    </div>
  );
}
```
- The Recommended Pattern: "Composition"
To put a Server Component inside a Client Component, you must pass the Server Component as children (or any other prop) from a parent Server Component.

Step 1: Create your Client Component with a hole (children)

```
"use client";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {children} {/* The Server Component will live here */}
    </div>
  );
}
```
- Nest them in a Server Page/Layout
    - Since page.tsx is a Server Component by default, it can "glue" them together.
```
import ClientWrapper from "./ClientWrapper";
import ServerComponent from "./ServerComponent";

export default function Page() {
  return (
    <ClientWrapper>
      <ServerComponent /> {/* ✅ This works! */}
    </ClientWrapper>
  );
}
```


