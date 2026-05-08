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
-  Need to instll mongodb `npm i mongodb`
- ![MongoDB Get API](./public/mongogetapi.png)
- ![MongoDB with NextJS Post API](./public/postapi.png)
- ![MongoDB with Put and patch api](./public/put-patchapi.png)
- 1[MongoDB with delete api](./public/delete-api.png)