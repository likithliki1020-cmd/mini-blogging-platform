# 📝 Mini Blogging Platform

A full-stack blogging platform that allows users to create, manage, and interact with blog content. The system includes authentication, content management, user engagement features, and an admin dashboard.

---

## 🚀 Features

### 👤 User Account & Authentication
- User registration and login system
- Secure password encryption
- Profile management (bio, profile image)
- Password reset and recovery

### ✍️ Blog Creation & Management
- Create, edit, and delete blog posts
- Rich text editor for writing blogs
- Draft & publish functionality
- Categories and tags support

### 🔍 Content Browsing & Discovery
- View blogs in list/grid format
- Blog detail page with author and date
- Search blogs by keywords
- Filter by category and tags
- Fully responsive design

### 💬 User Interaction & Engagement
- Commenting system with replies
- Like/reaction feature (optional)
- Notifications for engagement (optional)
- Comment moderation

### 🛠️ Admin Dashboard & Moderation
- Admin login and dashboard
- Manage users and blog posts
- Approve or remove blogs
- User account control
- Analytics and reports

### 🔐 Security & Data Protection
- Password hashing and secure storage
- Protection against SQL Injection & XSS
- Role-based access control (User/Admin)
- Secure database handling

---

## 🧰 Tech Stack

- **Frontend**: React / Next.js
- **Backend**: Node.js
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **UI**: ShadCN UI
- **Authentication**: Better Auth

---

## ⚙️ Installation & Setup

```bash
git clone https://github.com/your-username/mini-blogging-platform.git
cd mini-blogging-platform
bun install
bun run dev


extra_components to be installed

- bun add next-themes react-hook-form @hookform/resolvers zod sonner lucide-react

- bunx shadcn@latest add button input textarea label card badge avatar dialog dropdown-menu select separator skeleton sheet tabs toggle tooltip scroll-area table popover command switch alert progress

bun add @radix-ui/react-accordion @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-popover @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-toggle @radix-ui/react-tooltip cmdk
