# BitTree

A full-stack **Linktree clone** built with **Next.js (App Router)**, **MongoDB (Mongoose)**, **Cloudinary**, **Tailwind CSS**, and **Framer Motion**. Create a personalized link-in-bio page in three steps and share an interactive 3D profile card at `/<username>`.

---

## Features

- **3-Step Profile Builder (`/`)**
  - **Claim a Unique Handle:** Form validation via `react-hook-form` with duplicate-username conflict handling (`409 Conflict`).
  - **Dynamic Link Editor with Platform Autocomplete:** Add multiple links with keyboard (`ArrowUp`, `ArrowDown`, `Enter`) and pointer-driven autocomplete across 27 developer and social platforms (GitHub, LinkedIn, YouTube, Instagram, X, Discord, Reddit, LeetCode, Codeforces, CodeChef, HackerRank, GeeksforGeeks, Kaggle, Dev.to, Hashnode, Medium, Stack Overflow, npm, GitLab, CodePen, Replit, and more).
  - **Cloud Image Upload:** Upload profile avatars directly to Cloudinary (`bittree_profiles` folder) with image MIME-type validation.
- **Interactive Profile Page (`/[userprofile]`)**
  - **3D Tilt Card:** Spring-physics pointer tracking (`framer-motion` `useMotionValue`, `useSpring`, and `useTransform`) over a glassmorphic dark UI.
  - **Smart Link Buttons:** Platform-matched icons and automatic `https://` protocol normalization for external links.
  - **One-Click Profile Sharing:** Floating share bar that copies the profile URL to the clipboard with `react-toastify` feedback.
  - **Custom Loading State:** Multi-ring animated loading screen while fetching profile data.
- **Analytics:** Integrated `@vercel/analytics` in the root layout.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose 9](https://mongoosejs.com/)
- **Media Storage:** [Cloudinary](https://cloudinary.com/)
- **Forms & Notifications:** `react-hook-form`, `react-toastify`
- **Icons:** `lucide-react`, `react-icons`

---

## Project Structure

```text
├── app/
│   ├── [userprofile]/
│   │   └── page.js                # Dynamic public profile page with 3D motion card
│   ├── api/
│   │   ├── getdata/[username]/
│   │   │   └── route.js           # GET profile by username
│   │   ├── savedata/
│   │   │   └── route.js           # POST new BitTree profile
│   │   └── upload/
│   │       └── route.js           # POST profile image upload to Cloudinary
│   ├── globals.css
│   ├── layout.jsx                 # Root layout, Geist fonts, Vercel Analytics
│   ├── page.jsx                   # Home page rendering CreateBitTreeForm
│   └── scrollbar.css
├── components/
│   ├── CreateBitTreeForm.jsx      # 3-step BitTree creation form
│   ├── LinkButtons.js             # Animated external link button
│   ├── LinkInput.js               # Link label autocomplete + URL input
│   ├── LoadingScreen.js           # Animated loading overlay
│   └── Navbar.js                  # Top navigation bar
├── lib/
│   ├── BitTreeDb.js               # Cached Mongoose connection helper
│   └── cloudinary.js              # Cloudinary v2 SDK configuration
└── models/
    ├── bitTreeSchema.js           # BitTree Mongoose schema (username, links, imageurl, description)
    └── user.model.js              # User Mongoose schema
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **MongoDB** connection string (local or MongoDB Atlas)
- **Cloudinary** account (Cloud Name, API Key, and API Secret)

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd linktree
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
MONGO_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to create a BitTree profile.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |

---

## API Reference

### `POST /api/upload`
Uploads a profile image (`multipart/form-data` with a `file` field) to Cloudinary under the `bittree_profiles` folder.
- **Validation:** Requires a file with an `image/*` MIME type.
- **Response (`200`):** `{ "message": "file uploaded successfully!", "url": "<cloudinary_secure_url>" }`

### `POST /api/savedata`
Creates and saves a new BitTree profile in MongoDB.
- **Body (`application/json`):**
  ```json
  {
    "username": "johndoe",
    "imageurl": "https://res.cloudinary.com/...",
    "description": "Full-stack developer & creator",
    "links": [
      { "linkText": "GitHub", "linkUrl": "https://github.com/johndoe" }
    ]
  }
  ```
- **Responses:**
  - `200` – Profile saved successfully.
  - `400` – Validation error (`Please fill required Fields`).
  - `409` – Duplicate username (`Username has to be unique`).

### `GET /api/getdata/[username]`
Fetches the stored profile document for the given `username` from MongoDB.
