# Deployment Guide

This guide will help you deploy your Tic Tac Toe game to various platforms.

## Prerequisites

Before deploying, make sure you have:
1. Node.js installed (version 16 or higher)
2. A GitHub account
3. The project dependencies installed (`npm install`)

## Option 1: Deploy to Netlify (Recommended)

### Step 1: Build the Project
```bash
npm run build
```

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your tic-tac-toe repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Click "Deploy site"

Your site will be live at a Netlify URL (e.g., `https://your-site-name.netlify.app`)

## Option 2: Deploy to Vercel

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Deploy
```bash
vercel
```

Follow the prompts to connect your GitHub account and deploy.

## Option 3: Deploy to GitHub Pages

### Step 1: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 2: Add Scripts to package.json
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 3: Deploy
```bash
npm run deploy
```

### Step 4: Configure GitHub Pages
1. Go to your repository settings
2. Navigate to "Pages"
3. Select "gh-pages" branch as source
4. Save

## Option 4: Manual Deployment

### Step 1: Build
```bash
npm run build
```

### Step 2: Upload
Upload the contents of the `dist` folder to any web hosting service.

## Custom Domain (Optional)

1. Purchase a domain from a registrar
2. Configure DNS settings to point to your hosting platform
3. Add the custom domain in your hosting platform settings

## Environment Variables

If you need to configure environment variables:
1. Create a `.env` file in your project root
2. Add your variables: `VITE_API_KEY=your_key_here`
3. Access them in your code: `import.meta.env.VITE_API_KEY`

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check for syntax errors in your code
- Verify Node.js version compatibility

### Deployment Issues
- Check build output directory matches hosting platform requirements
- Verify all files are included in the build
- Check hosting platform logs for errors

### Performance Issues
- Optimize images and assets
- Enable compression on your hosting platform
- Use CDN for static assets

## Support

If you encounter issues:
1. Check the hosting platform's documentation
2. Review build logs and error messages
3. Ensure your project builds locally before deploying

