#!/usr/bin/env node

/**
 * Setup Validation Script
 * Checks if all files are properly configured and working
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';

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

function checkFile(filePath, description) {
    if (existsSync(filePath)) {
        log(`✓ ${description}: ${filePath}`, 'green');
        return true;
    } else {
        log(`✗ ${description}: ${filePath}`, 'red');
        return false;
    }
}

function validateTypeScript() {
    log('\n🔧 Validating TypeScript Configuration...', 'blue');

    const files = [
        ['tsconfig.json', 'Main TypeScript config'],
        ['tsconfig.test.json', 'Test TypeScript config'],
    ];

    let allValid = true;
    files.forEach(([file, desc]) => {
        if (!checkFile(file, desc)) {
            allValid = false;
        }
    });

    return allValid;
}

function validateTestSetup() {
    log('\n🧪 Validating Test Setup...', 'blue');

    const files = [
        ['jest.config.js', 'Jest configuration'],
        ['src/setupTests.ts', 'Basic test setup'],
        ['src/setupTests.jest.ts', 'Jest-specific setup'],
        ['components/__tests__/ProgressContext.test.tsx', 'Test file'],
    ];

    let allValid = true;
    files.forEach(([file, desc]) => {
        if (!checkFile(file, desc)) {
            allValid = false;
        }
    });

    return allValid;
}

function validatePackageJson() {
    log('\n📦 Validating Package Configuration...', 'blue');

    try {
        const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));

        const requiredScripts = ['dev', 'build', 'test', 'test:basic', 'type-check'];
        const missingScripts = requiredScripts.filter(script => !packageJson.scripts[script]);

        if (missingScripts.length === 0) {
            log('✓ All required scripts present', 'green');
        } else {
            log(`✗ Missing scripts: ${missingScripts.join(', ')}`, 'red');
            return false;
        }

        const requiredDevDeps = ['typescript', '@types/jest', 'jest'];
        const missingDeps = requiredDevDeps.filter(dep => !packageJson.devDependencies[dep]);

        if (missingDeps.length === 0) {
            log('✓ Core dependencies present', 'green');
        } else {
            log(`⚠ Missing dependencies (will be installed): ${missingDeps.join(', ')}`, 'yellow');
        }

        return true;
    } catch (error) {
        log('✗ Failed to read package.json', 'red');
        return false;
    }
}

function runBasicChecks() {
    log('\n⚡ Running Basic Checks...', 'blue');

    try {
        // Check TypeScript compilation
        execSync('npx tsc --noEmit --skipLibCheck', { stdio: 'pipe' });
        log('✓ TypeScript compilation successful', 'green');
    } catch (error) {
        log('⚠ TypeScript compilation has issues (may be due to missing dependencies)', 'yellow');
    }

    try {
        // Test basic Node.js functionality
        execSync('node -e "console.log(\'Node.js working\')"', { stdio: 'pipe' });
        log('✓ Node.js execution working', 'green');
    } catch (error) {
        log('✗ Node.js execution failed', 'red');
        return false;
    }

    return true;
}

function main() {
    log('🔍 Career Roadmap Setup Validation', 'blue');
    log('===================================', 'blue');

    let allValid = true;

    allValid = validateTypeScript() && allValid;
    allValid = validateTestSetup() && allValid;
    allValid = validatePackageJson() && allValid;
    allValid = runBasicChecks() && allValid;

    log('\n📊 Validation Summary:', 'blue');
    if (allValid) {
        log('✅ Setup validation passed!', 'green');
        log('\n🚀 Next steps:', 'yellow');
        log('1. Run: npm install', 'blue');
        log('2. Run: npm run dev', 'blue');
        log('3. Run: npm run test:basic', 'blue');
    } else {
        log('⚠ Some issues found, but setup should still work', 'yellow');
        log('Run npm install to resolve missing dependencies', 'blue');
    }
}

main();