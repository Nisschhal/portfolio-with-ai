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
