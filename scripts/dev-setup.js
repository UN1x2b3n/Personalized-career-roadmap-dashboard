#!/usr/bin/env node

/**
 * Development Setup Script
 * Automates common development tasks and environment setup
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const colors = {
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function runCommand(command, description) {
  try {
    log(`Running: ${description}`, 'blue');
    execSync(command, { stdio: 'inherit' });
    log(`✓ ${description} completed`, 'green');
  } catch (error) {
    log(`✗ ${description} failed`, 'red');
    throw error;
  }
}

function checkPrerequisites() {
  log('Checking prerequisites...', 'yellow');

  try {
    execSync('node --version', { stdio: 'pipe' });
    log('✓ Node.js is installed', 'green');
  } catch {
    log('✗ Node.js is not installed', 'red');
    process.exit(1);
  }

  try {
    execSync('npm --version', { stdio: 'pipe' });
    log('✓ npm is installed', 'green');
  } catch {
    log('✗ npm is not installed', 'red');
    process.exit(1);
  }
}

function setupEnvironment() {
  log('Setting up development environment...', 'yellow');

  // Create .env.local if it doesn't exist
  const envPath = '.env.local';
  if (!existsSync(envPath)) {
    const envContent = `# Development Environment Variables
VITE_APP_NAME=Career Roadmap Dashboard
VITE_APP_VERSION=1.0.0
VITE_ENVIRONMENT=development

# Add your environment variables here
# VITE_API_URL=http://localhost:3001
`;
    writeFileSync(envPath, envContent);
    log('✓ Created .env.local file', 'green');
  }

  // Create .gitignore additions if needed
  const gitignorePath = '.gitignore';
  if (existsSync(gitignorePath)) {
    const gitignoreContent = readFileSync(gitignorePath, 'utf8');
    const additions = [
      '# Development files',
      '.env.local',
      '.vscode/settings.json',
      'dist/',
      'coverage/',
      '*.log'
    ];

    const missingEntries = additions.filter(entry => !gitignoreContent.includes(entry));
    if (missingEntries.length > 0) {
      writeFileSync(gitignorePath, gitignoreContent + '\n' + missingEntries.join('\n') + '\n');
      log('✓ Updated .gitignore', 'green');
    }
  }
}

function installDependencies() {
  log('Installing dependencies...', 'yellow');
  runCommand('npm install', 'Install dependencies');
}

function setupVSCodeSettings() {
  log('Setting up VS Code configuration...', 'yellow');

  const vscodeDir = '.vscode';
  const settingsPath = join(vscodeDir, 'settings.json');

  if (!existsSync(vscodeDir)) {
    execSync(`mkdir ${vscodeDir}`);
  }

  const settings = {
    "typescript.preferences.importModuleSpecifier": "relative",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true,
      "source.organizeImports": true
    },
    "files.associations": {
      "*.css": "tailwindcss"
    },
    "tailwindCSS.includeLanguages": {
      "typescript": "javascript",
      "typescriptreact": "javascript"
    },
    "tailwindCSS.experimental.classRegex": [
      ["cn\\(([^)]*)\\)", "'([^']*)'"],
      ["clsx\\(([^)]*)\\)", "'([^']*)'"]
    ]
  };

  writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
  log('✓ Created VS Code settings', 'green');
}

function runHealthCheck() {
  log('Running health check...', 'yellow');

  try {
    runCommand('npm run type-check', 'TypeScript type checking');
    log('✓ TypeScript compilation successful', 'green');
  } catch {
    log('⚠ TypeScript compilation failed - check for errors', 'yellow');
  }

  try {
    runCommand('npm run build', 'Test production build');
    log('✓ Production build successful', 'green');
  } catch {
    log('⚠ Production build failed - check for errors', 'yellow');
  }

  // Test basic functionality
  try {
    log('Running basic tests...', 'blue');
    runCommand('node -e "console.log(\'✓ Node.js execution test passed\')"', 'Node.js test');
  } catch {
    log('⚠ Basic tests failed', 'yellow');
  }
}

function main() {
  log('🚀 Career Roadmap Development Setup', 'blue');
  log('=====================================', 'blue');

  try {
    checkPrerequisites();
    setupEnvironment();
    installDependencies();
    setupVSCodeSettings();
    runHealthCheck();

    log('\n🎉 Setup completed successfully!', 'green');
    log('\nNext steps:', 'yellow');
    log('1. Run "npm run dev" to start development server', 'blue');
    log('2. Open http://localhost:5173 in your browser', 'blue');
    log('3. Start coding! 🚀', 'blue');

  } catch (error) {
    log('\n❌ Setup failed. Please check the errors above.', 'red');
    process.exit(1);
  }
}

main();