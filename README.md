# Surya National Computer — Website + Student Management Portal

This is a deployable starter project for:
- Public institute homepage and admission application
- Supabase-backed application storage
- Main Admin and Teacher Admin roles
- Admin application review and course/fee management
- Student login and student dashboard

## Important status
This project is a **backend-connected starter**, not yet a live public website. It becomes operational after you create a Supabase project, run the SQL, configure the project keys, deploy the Edge Function, and deploy the site. Do not publish real student data until you have tested permissions with separate test accounts.

## Included files
- `index.html` — public homepage and online admission form
- `admin.html` — admin login, application review, course/fee management
- `student.html` — student login and dashboard
- `config.js` — Supabase project URL and publishable/anon key
- `supabase/schema.sql` — database tables, roles, and Row Level Security policies
- `supabase/functions/approve-application/index.ts` — secure server-side approval function

## Setup

### 1. Create Supabase
1. Create a project at https://supabase.com/
2. In Project Settings → API, copy the Project URL and publishable (anon) key.
3. Put them in `config.js`.
4. Never put the `service_role` key in any HTML or browser JavaScript.

### 2. Create database
Open Supabase → SQL Editor → New query.
Paste and run `supabase/schema.sql`.

### 3. Create the first Main Admin
1. In Supabase Authentication → Users, create the first trusted admin account using an email address controlled by the institute.
2. Copy that user's UUID.
3. In SQL Editor, run (replace the UUID):
   `insert into public.profiles (id, full_name, role) values ('YOUR-USER-UUID', 'Main Admin', 'main_admin');`
4. Sign in at `admin.html`.
5. The Main Admin can add Teacher Admins by creating their Auth users in Supabase and inserting their UUIDs into `profiles` with role `teacher_admin`.

Do not share the Main Admin password. Give each teacher their own account.

### 4. Deploy approval Edge Function
The approval function creates a student Auth account securely on the server and writes the generated registration number and username. It requires the Supabase service role key as a server secret only.

Using Supabase CLI:
- `supabase login`
- `supabase link --project-ref YOUR_PROJECT_REF`
- `supabase secrets set SUPABASE_URL=https://YOUR_PROJECT.supabase.co SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY`
- `supabase functions deploy approve-application`

Never paste the service role key into `config.js`, HTML, chat, or a public repository.

The student must provide an email address in the admission form. On approval, the function creates an account and emails a password-setup link. Configure Supabase Auth email templates and SMTP for reliable delivery. Until SMTP is configured, use the Supabase dashboard's generated link for testing. The student sets their own password; the institute does not need to know it.

### 5. Deploy the website
Upload the project files to a static host such as Vercel, Netlify, or Cloudflare Pages. Keep the HTML files and `config.js` in the same site root. Add your custom domain in the hosting dashboard and follow its DNS instructions.

### 6. Before real use
- Replace the sample course names and verify fees/duration.
- Confirm the institute's contact number and address.
- Add a privacy notice and retention policy.
- Test public application submission, admin permissions, teacher permissions, student isolation, and password reset.
- Enable backups and review Supabase usage limits.
- Ask a qualified adult/institute owner to manage domain, hosting, student data, and payment accounts.

## Current design choices
- Public registration creates an `application` only; it does not create a student account.
- Only Main Admin / Teacher Admin can review applications.
- Only Main Admin can add/remove admin roles (role assignment is intentionally not exposed to teachers).
- Approval is server-side and creates the student account. Student login uses the email they registered with.
- Fees are editable from the admin page.
- This starter does not collect payments or issue certificates.
