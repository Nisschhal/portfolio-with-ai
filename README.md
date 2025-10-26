# NextZen Portfolio with AI

## Description

## Requirments

- Next.js as the framework
- Clerk for authentication

## Implmentation

1. Create a Next.js project
   - [https://nextjs.org/docs/app/getting-started/installation](https://nextjs.org/docs/app/getting-started/installation)
2. Install Clerk for authentication and configure it
   - Create a project
   - Add Clerk to your project [https://dashboard.clerk.com/apps/app_34YWBQzWnakZe8XQFMDjvof2KoX/instances/ins_34YWBOo2QFw8lBNMy1PHbwS0Wcj](https://dashboard.clerk.com/apps/app_34YWBQzWnakZe8XQFMDjvof2KoX/instances/ins_34YWBOo2QFw8lBNMy1PHbwS0Wcj)

     **_Note: `middleware.ts` has been updated to `proxy.ts` from NextJS 16+ _**

3. Sanity for CMS
   1. Create an account/login [sanity.io](https://sanity.io/)
      - Create a new project [sanity.io/manage](https://sanity.io/manage)
      - Go into the project and install given deps for Sanity
      - Run the following command
        `npm create sanity@latest -- --project la6o03tx --dataset production --template clean`
      - it might ask you to follow few prompts and configure the project or route to sanity studio/db `/studio`

   2. Create SchemaTypes(aka models) for your project/db and import into `index.js`
      - profile,
      - project,
      - skill,
      - experience,
      - education,
      - testimonial,
      - certification,
      - achievement,
      - blog,
      - service,
      - contact,
      - siteSettings,
      - navigation,
   3. Create a structure for your project/db in `sanity/structure.ts`
   4. Import the date from `Data/import-all.sh` by running the following command
      - `./import-all.sh ${YOUR_DATASET_NAME}` mine is `production` but for testing you can use `development`
      - **_You can create datasets in Sanity Studio too._**
      - **_Don't forget to change the dataset name in .env.local as default is `production`._**
   5. Seperate the sanity and app section in group route (sanity) & (portfolio)
      - Both need layout.tsx but sanity studio layout doesn't need clerk provider wrapper

   6. Quering the data with GROQ: [https://www.sanity.io/docs/content-lake/groq-introduction](https://www.sanity.io/docs/content-lake/groq-introduction)
      - append script in package.json
        ```JSON
        {"scripts": {
        "typegen": "sanity schema extract && sanity typegen generate"
        }}
        ```
      - For more Detail on typesafety : [https://www.sanity.io/docs/apis-and-sdks/sanity-typegen](https://www.sanity.io/docs/apis-and-sdks/sanity-typegen)
      - run `npm run typegen`
      - This will create extract the schemaTypes from Sanity into `./schema.json` and generate a typescript file in `.sanity.types.ts` for typesafety

      **_Note: whenever you create new GROQ queries, run `npm run typegen` to update the types_**

   7. Fetching data into frontend
      - In your `https://www.sanity.io/manage` -> `your-project` -> Gettting started -> Displaying Content into frontend.
      - Follow instruction, most of which we already did like create project and so on.
      - So just install given deps.
      - Sanity client is already created and `sanity/lib/live.ts` has sanityFetch to fetch Query and SanityLive for real-time data so import into layout below {children} <SanityLive />.

      - **_Note:To make all these typesafety work you need to `sanity-typegen.json` file to tell typegen where to find the schema and load types._**

        ```JSON
        {
        "path": "./{app,components,sanity}/**/*.{ts,tsx,js,jsx}",
        "schema": "schema.json",
        "generates": "./sanity.types.ts",
        "overloadClientMethods": true
        }
        ```

      - Run `npm run typegen` again to update the types
      - Now when you hover the result of your query it will show the typesafety
