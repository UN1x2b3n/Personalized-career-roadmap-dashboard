#!/usr/bin/env node

/**
 * Fix Import Script
 * Removes version numbers from import statements in UI components
 */

import { readdirSync, readFileSync, writeFileSync } from 'fs';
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

function fixImportsInFile(filePath) {
    try {
        let content = readFileSync(filePath, 'utf8');
        let modified = false;

        // Fix versioned imports like @package@1.2.3
        const versionedImportRegex = /from\s+["']([^"']+)@[\d.]+["']/g;
        const newContent = content.replace(versionedImportRegex, (match, packageName) => {
            modified = true;
            return `from "${packageName}"`;
        });

        if (modified) {
            writeFileSync(filePath, newContent);
            log(`✓ Fixed imports in ${filePath}`, 'green');
            return true;
        }

        return false;
    } catch (error) {
        log(`✗ Error fixing ${filePath}: ${error.message}`, 'red');
        return false;
    }
}

function main() {
    log('🔧 Fixing Import Statements', 'blue');
    log('============================', 'blue');

    const uiDir = 'components/ui';
    let totalFixed = 0;

    try {
        const files = readdirSync(uiDir).filter(file => file.endsWith('.tsx'));

        for (const file of files) {
            const filePath = join(uiDir, file);
            if (fixImportsInFile(filePath)) {
                totalFixed++;
            }
        }

        log(`\n📊 Summary: Fixed imports in ${totalFixed} files`, 'blue');

        if (totalFixed > 0) {
            log('✅ Import fixes completed!', 'green');
            log('🚀 Try running npm run dev again', 'yellow');
        } else {
            log('ℹ️ No import issues found', 'yellow');
        }

    } catch (error) {
        log(`✗ Error reading UI directory: ${error.message}`, 'red');
    }
}

main();