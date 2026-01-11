# LaunchGood Recurring Donations Landing Page

A responsive, high-fidelity landing page for LaunchGood's Recurring Donations feature, built with Vite, React, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173` (or the URL shown in the terminal).

## Deployment to GitHub Pages

This project is configured for client-side deployment.

1. **Update `vite.config.ts`**:
   Ensure the `base` property is set correctly if you are deploying to a project page (e.g., `https://username.github.io/repo-name/`).
   
   ```typescript
   // vite.config.ts
   export default defineConfig({
     base: '/repo-name/', // Replace with your repository name if needed
     plugins: [react()],
   })
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   You can use the `gh-pages` package or a GitHub Action.

   **Using GitHub Action:**
   - Go to Settings > Pages in your repository.
   - Set the source to "GitHub Actions".
   - Create a workflow file `.github/workflows/deploy.yml` with standard static site deployment configuration targeting the `dist` folder.

   **Manual Deployment:**
   Push the contents of the `dist` folder to your styling branch or `gh-pages` branch.

## Project Structure

- `src/LandingPage.tsx`: Main landing page component containing all sections.
- `tailwind.config.js`: Custom theme configuration including the Gold/Amber palette and typography.
- `src/index.css`: Global styles and font imports.

## Technologies

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) (Icons)
