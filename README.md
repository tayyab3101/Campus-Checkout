# Campus Store | Web Engineering Lab 3
Use Node.js 22 or 24 LTS. Extract the ZIP. Open the folder with package.json in VS Code and select Terminal > New Terminal.
Run each command separately on Windows. Use npm instead of npm.cmd on other systems.

    npm.cmd install
    npm.cmd test
    npm.cmd run build
    npm.cmd run dev

Open the Local link. Add the mouse twice, open Cart and log in with student@example.com and Lab123. Go to checkout, then Place Order (Mock Payment). Log out and try /checkout directly. Use Win+Shift+S to capture the browser and the terminal results. Ctrl+C stops Vite.

The token is a public demo marker. No real payment, private data or real passwords should be used. Login survives refresh. The Redux cart is in memory and resets on reload or logout.

## Publish on GitHub and Vercel
Install Git and GitHub CLI if needed. Run these once in this extracted folder. Use your own Git name and email if Git asks for them. Choose a different unused repository name if needed.

    gh auth login
    git init -b main
    git add .
    git commit -m "Web Engineering lab 3"
    gh repo create campus-checkout-lab --private --source=. --remote=origin --push

Alternatively use VS Code Source Control > Publish to GitHub and choose a private repository.
Open https://vercel.com/new and sign in. Import the repository, choose Vite, and deploy from the project root. The build command is npm run build and output is dist. Vercel serves api/login.js and api/products.js on the same domain. No environment variables are required. Do not upload only dist.

## Verify the deployment
Replace YOUR-URL with the actual public production address. Use Edge or Chrome on Windows.

    npm.cmd run verify -- https://YOUR-URL.vercel.app

This creates five screenshots and result.txt under evidence in a new timestamped folder. Add the links and screenshots to the final Word page. For screenshots including the address bar, open the live site manually and repeat the same steps.
