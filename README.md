# The Copper Mug — Angular Pub Website

A simple, responsive Angular pub / bar website starter.

## Features
- Pub landing page with hero section
- About section
- Sample drinks and food menu
- Menu filters (All / Drinks / Food)
- Contact and table enquiry section
- Responsive layout for mobile and desktop

## Requirements
- Node.js (LTS recommended)
- npm

## Run in VS Code

1. Extract this ZIP file.
2. Open the extracted `angular-pub-website` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm start
   ```

6. Open the local address shown in the terminal (usually http://localhost:4200).

## Create a production build

```bash
npm run build
```

The production files are created inside:

```text
dist/angular-pub-website/browser/
```

## Customize
- Edit menu items in `src/app/app.component.ts`.
- Edit page text and sections in `src/app/app.component.html`.
- Edit design in `src/app/app.component.css`.
- Replace the sample address, phone number and email before publishing.

## Notes
- This is a front-end demo. It does not include a database, real table booking, payment processing, or user login.
- Menu items and prices are sample content.
- The hero photo loads from Unsplash and needs an internet connection.
- Check local laws and age requirements before serving or advertising alcohol.
