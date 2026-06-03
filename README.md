# Up-Grade — Nigerian Student Academic Companion

Up-Grade is a modern, responsive, full-stack academic companion and productivity manager tailored specifically for university undergraduates in Nigeria. Built on standard **National Universities Commission (NUC)** grade-point benchmarking algorithms, the app merges academic tracking, sessional budgeting, deadline scheduling, and course-vault document storage.

---

## 🚀 Visual Design & Aesthetics

The application is styled with a highly polished **Material 3 / Space-Glass theme** leveraging Tailwind CSS:
- **Atmospheric Visuals**: A pristine dark canvas optimized for eye safety during late-night exam preparations.
- **Micro-Animations**: Fluid transitions and physics-based state animations provided by `motion` (`motion/react`).
- **Interactive Metrics**: Smooth gauge components, dynamic status chips, and SVG progress bars mapping out sessional achievements.

---

## 📦 Core Architecture & Feature Modules

### 1. NUC-Aligned Academic Progress Tracker
- **Double-Semester GPA Algorithm**: Features a precise grade point evaluation block corresponding to sessional course units (e.g., 5.0 unit scale).
- **Interactive Threshold Simulator**: Simulates final review targets to forecast minimal required exam scores needed to cross degree award bands (e.g., First Class, Second Class Upper).
- **Quality Points Ledger**: Stresstest-validated calculator handling continuous assessment weight values (CA) % vs. exam % splits.

### 2. Expense & Budget Semester Ledger
- **Sessional Ledger Log**: Students track daily allowances, transport costs, off-campus hostel rent, textbooks, and handouts.
- **Budget Categorization**: Smart grouping for Academic, Welfare, Social, and Rent to support frugal living.
- **Pocket Money Estimator**: High-visibility remaining balance counter and warning limits to flag overspending.

### 3. Sessional Planner & Calendar
- **Deadline Matrix**: Timetabled tracking for examinations, assignment submissions, tests, and seminar days.
- **Urgency Filters**: Staggered cards sorted dynamically by high, medium, and low urgency thresholds.

### 4. Document Vault & E-Notes Repository
- **Course Folders**: Classify materials dynamically (e.g., Past Questions, Laboratory Manuals, Personal Notes).
- **Storage Metrics**: Visually reflects allocated storage targets corresponding to basic and premium tiers.

### 5. Subscription Upgrade & Payment Verification (Aura Gateway)
- **Scholar Pro Plan** (₦5,000 / Semester): Expands virtual storage limits to 2.0 GB.
- **Excellence Suite** (₦15,000 / Semester): Expands storage limits to 5.0 GB with prioritized download channels.
- **Manual Voucher Processing**: Students generate virtual invoice references (e.g., `UPG-INV-######`) and upload transaction receipts.

### 6. Admin Panel Console
- **Administrative Portal**: Secure oversight for payments and student profiles.
- **Voucher Approval Flow**: Admins can approve or decline uploaded student receipt deposits instantly, triggering immediate account status promotions in real-time.

---

## 🔐 Credentials & Default Accounts

To facilitate instant testing and evaluation in the Sandbox, use the following pre-seeded records:

- **System Administrator Account**:
  - **Email**: `admin@university.edu`
  - **Password**: `adminpassword123`
  - **Permissions**: Full access to sessional metrics and student upgrading approvals.

- **Demo Student Account (Supabase Fallback)**:
  - **Email**: `student@university.edu`
  - **Password**: `password123`

---

## 🗄️ Database Schema & Storage Setup (Supabase)

EduSuite is designed to run **offline-first** (gracefully falling back to secure, reactive client state), but contains an optional, ready-to-scale SQL relational persistence schema.

### Postgres Schema (Supabase Dashboard Initialization Script)

To connect are real database, copy and run the following commands inside your Supabase client console:

```sql
-- 1. Create Profiles Table (Universities pre-loaded)
CREATE TABLE IF NOT EXISTS public.profiles (
  email TEXT PRIMARY KEY,
  fullname TEXT NOT NULL,
  matric_number TEXT,
  phone TEXT,
  school TEXT,
  faculty TEXT,
  department TEXT,
  level TEXT,
  avatar_url TEXT,
  tier TEXT DEFAULT 'free',
  password TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Grades Table
CREATE TABLE IF NOT EXISTS public.grades (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  course_code TEXT NOT NULL,
  course_name TEXT NOT NULL,
  assignment TEXT,
  grade TEXT,
  percentage INTEGER,
  status TEXT,
  feedback TEXT,
  credits INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create Deadlines Table
CREATE TABLE IF NOT EXISTS public.deadlines (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT,
  urgency TEXT DEFAULT 'medium',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create Expenses Table
CREATE TABLE IF NOT EXISTS public.expenses (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create Folders Table
CREATE TABLE IF NOT EXISTS public.folders (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  name TEXT NOT NULL,
  file_count INTEGER DEFAULT 0,
  size TEXT DEFAULT '0.0 KB',
  color_class TEXT,
  bg_class TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Create Materials Table
CREATE TABLE IF NOT EXISTS public.materials (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  folder_id TEXT REFERENCES public.folders(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT,
  date_modified TEXT,
  size TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Create Payments Table
CREATE TABLE IF NOT EXISTS public.payments (
  id TEXT PRIMARY KEY,
  user_email TEXT REFERENCES public.profiles(email) ON DELETE CASCADE,
  user_name TEXT,
  plan TEXT DEFAULT 'basic',
  amount NUMERIC,
  receipt_url TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Row Level Security bypass for seamless sessional requests
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.deadlines DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.folders DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments DISABLE ROW LEVEL SECURITY;

-- 9. Insert Core Administration accounts
INSERT INTO public.profiles (email, fullname, tier, password)
VALUES ('admin@university.edu', 'System Administrator', 'admin', 'adminpassword123')
ON CONFLICT (email) DO NOTHING;
```

---

## 🛠️ Environment Variables Configuration

In secondary staging or deployment environments, reference these secret credentials within your secure system configuration parameters:

```env
# Supabase Persistent Access Credentials
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anonymous_api_key_here
```

