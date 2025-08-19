# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### 1. "npm install" fails
**Problem**: Package installation errors
**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json, then reinstall
rm -rf node_modules package-lock.json
npm install

# Try using yarn instead
npm install -g yarn
yarn install
```

### 2. "Module not found" errors
**Problem**: Import paths not working
**Solutions**:
- Make sure all files are in the correct folders
- Check that file names match exactly (case-sensitive)
- Restart the dev server: `Ctrl+C` then `npm run dev`

### 3. Tailwind styles not working
**Problem**: No styling appears
**Solutions**:
- Make sure `styles/globals.css` is imported in `src/main.tsx`
- Check that `@tailwindcss/vite` is installed
- Restart the dev server

### 4. TypeScript errors
**Problem**: Red squiggly lines in VS Code
**Solutions**:
- Install TypeScript: `npm install -g typescript`
- Restart VS Code: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"
- Check that all imports have correct file extensions

### 5. Port 5173 already in use
**Problem**: Development server won't start
**Solutions**:
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

## VS Code Extensions (Recommended)

Install these extensions for better development experience:
- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense** 
- **TypeScript Importer**
- **Auto Rename Tag**
- **Prettier - Code formatter**

## Performance Tips

### Hot Module Replacement (HMR)
- Changes should reflect instantly in browser
- If not working, refresh the page manually

### Browser DevTools
- Press `F12` to open DevTools
- Check Console tab for any JavaScript errors
- Network tab shows if files are loading correctly

## Getting Help

If you're still having issues:
1. Check the browser console for error messages
2. Look at the VS Code terminal for build errors
3. Make sure Node.js version is 18+: `node --version`
4. Try running in incognito/private browser mode