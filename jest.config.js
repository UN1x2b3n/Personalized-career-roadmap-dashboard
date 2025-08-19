/** @type {import('jest').Config} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/src/setupTests.jest.ts'],
    moduleNameMapping: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    },
    transform: {
        '^.+\\.(ts|tsx)$': ['ts-jest', {
            tsconfig: 'tsconfig.test.json'
        }],
    },
    testMatch: [
        '<rootDir>/components/**/__tests__/**/*.(ts|tsx)',
        '<rootDir>/components/**/*.(test|spec).(ts|tsx)',
        '<rootDir>/src/**/__tests__/**/*.(ts|tsx)',
        '<rootDir>/src/**/*.(test|spec).(ts|tsx)',
    ],
    collectCoverageFrom: [
        'components/**/*.(ts|tsx)',
        'src/**/*.(ts|tsx)',
        '!**/*.d.ts',
        '!**/node_modules/**',
        '!**/*.test.*',
        '!**/__tests__/**',
    ],
    coverageReporters: ['text', 'lcov', 'html'],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    transformIgnorePatterns: [
        'node_modules/(?!(.*\\.mjs$))',
    ],
    globals: {
        'ts-jest': {
            tsconfig: 'tsconfig.test.json'
        }
    }
};