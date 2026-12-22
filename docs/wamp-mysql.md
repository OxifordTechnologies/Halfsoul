# Local MySQL with WAMP

1. Start WAMP and make sure its MySQL service is running. Confirm the MySQL port in WAMP; the default is `3306`.
2. In phpMyAdmin or a MySQL client, create the application database:

   ```sql
   CREATE DATABASE half_soul CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your WAMP MySQL credentials:

   ```text
   mysql://USER:URL_ENCODED_PASSWORD@127.0.0.1:3306/half_soul
   ```

   URL-encode special characters in the password. Keep `.env` local and do not commit it.
   For Vercel deployments, use a hosted MySQL database and set its externally
   reachable connection URL as `DATABASE_URL` in the Vercel project's
   Environment Variables. `127.0.0.1` refers to the Vercel runtime itself, not
   your local WAMP server.
4. Stop any running Next.js server for this project, then create/update the tables and generate the Prisma client:

   ```powershell
   npx prisma db push
   npx prisma generate
   ```

5. To create the first admin, set credentials only in the current PowerShell session, then run Prisma seed:

   ```powershell
   $env:ADMIN_EMAIL = "admin@halfsoul.com"
   $securePassword = Read-Host "Admin password" -AsSecureString
   $env:ADMIN_PASSWORD = (New-Object System.Net.NetworkCredential("", $securePassword)).Password
   npx prisma db seed
   Remove-Item Env:ADMIN_EMAIL, Env:ADMIN_PASSWORD
   ```

   Enter the password you chose at the prompt. It is hashed before being stored. The seed command refuses to overwrite an existing admin account.
6. Start the Next.js server again and sign in with the email and password you entered. The password you provided earlier is weak; use it only for local testing, and choose a stronger one before deployment.

Switching from PostgreSQL to MySQL does not transfer existing data. Export and migrate any PostgreSQL data separately before using MySQL.
