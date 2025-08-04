# PetPal India - E-commerce Pet Supply Store

Welcome to PetPal India! This is a modern, full-stack e-commerce application built with Next.js, designed as a one-stop online shop for pet supplies in India. It features a clean, responsive design, a complete shopping experience from product browsing to checkout, and robust user account management powered by Supabase.


## Core Features

*   **Product Catalog:** Browse products with category filtering.
*   **Shopping Cart:** Fully functional cart to add, update, and remove items.
*   **User Authentication:** Secure user signup and login handled by Supabase Auth.
*   **Database Integration:** Product and user data managed through a Supabase Postgres database.
*   **Responsive Design:** A beautiful and functional UI built with ShadCN and Tailwind CSS that works on all devices.
*   **Theming:** Includes both light and dark themes.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **UI:** [React](https://react.dev/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Component Library:** [ShadCN UI](https://ui.shadcn.com/)
*   **Database & Auth:** [Supabase](https://supabase.io/)
*   **AI (Optional):** [Genkit](https://firebase.google.com/docs/genkit)

---

## Getting Started

Follow these instructions to set up and run the project on your local machine for development and testing.

### 1. Prerequisites

Make sure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v18 or later recommended)
*   [npm](https://www.npmjs.com/) (comes with Node.js)

### 2. Installation

Clone the repository and install the required dependencies.

```bash
# Install project dependencies
npm install
```

### 3. Environment Variable Setup

This project requires a connection to a Supabase project to handle the database and user authentication.

1.  **Create a `.env.local` file** in the root of your project by copying the example file:
    ```bash
    cp .env.local.example .env.local
    ```
2.  **Log in to your Supabase account** and navigate to your project's dashboard.
3.  **Find your API Credentials:**
    *   Go to **Project Settings** (the gear icon in the left sidebar).
    *   Click on the **API** tab.
4.  **Update `.env.local`:**
    *   Copy the **Project URL** and paste it as the value for `NEXT_PUBLIC_SUPABASE_URL`.
    *   Copy the **`anon` public key** and paste it as the value for `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
    *   Under "Project API keys", find and copy the **`service_role` secret key** and paste it as the value for `SUPABASE_SERVICE_ROLE_KEY`.

Your `.env.local` file should now look like this, but with your actual keys:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```

### 4. Database Setup and Seeding

You need to create the `products` table in your Supabase database and populate it with data.

#### Step 4.1: Create the 'products' Table

1.  In your Supabase project dashboard, go to the **Table Editor** (the table icon).
2.  Click **"+ New table"**.
3.  Set the table name to **`products`**.
4.  Make sure to **uncheck "Enable Row Level Security (RLS)"** for now. We will enable it with a policy later.
5.  Add columns matching the structure below. Pay close attention to the data types.
    *   `id`: `text` (and make it the Primary Key)
    *   `name`: `text`
    *   `slug`: `text`
    *   `description`: `text`
    *   `price`: `int8` (or `numeric`)
    *   `image`: `text`
    *   `category`: `text`
    *   `categorySlug`: `text`
    *   `rating`: `float8`
    *   `reviews`: `int8`
6.  Click **"Save"** to create the table.

#### Step 4.2: Enable Public Read Access (RLS)

For security, we need to enable Row Level Security and create a policy that allows anyone to view the products.

1.  In your Supabase dashboard, go to the **SQL Editor** (the `SQL` icon).
2.  Click **"+ New query"**.
3.  Paste the following SQL code and click **"RUN"**:
    ```sql
    -- This command ensures RLS is active on the table
    ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

    -- This policy allows anyone to read (SELECT) rows from the products table
    CREATE POLICY "Allow public read access" ON public.products
    FOR SELECT USING (true);
    ```

#### Step 4.3: Run the Seed Script

Now, run the provided script from your local terminal to populate the `products` table with the initial set of items.

```bash
node seed.js
```

You should see a success message in your terminal. You can verify that the data has been added by checking the `products` table in the Supabase Table Editor.

### 5. Running the Development Server

You are now ready to run the application!

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser to see the running application.

## Available Scripts

*   `npm run dev` - Starts the development server with Turbopack.
*   `npm run build` - Creates a production-ready build of the application.
*   `npm run start` - Starts the production server (requires a build first).
*   `npm run lint` - Lints the codebase for errors.
*   `npm run typecheck` - Runs the TypeScript compiler to check for type errors.
*   `node seed.js` - Populates the database with initial product data.
*   `npm run genkit:dev` - Starts the Genkit development server for AI flows.

Enjoy exploring and building with PetPal India!
