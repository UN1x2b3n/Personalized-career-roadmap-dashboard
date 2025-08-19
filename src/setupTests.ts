// Test setup file - works with or without Jest installed
// This file provides mocks and setup for testing environment

// Simple mock function creator
const createMockFn = () => {
    const fn = () => { };
    return Object.assign(fn, {
        mockImplementation: (impl: any) => impl,
        mockClear: () => { },
    });
};

// Mock localStorage
const localStorageMock = {
    getItem: createMockFn(),
    setItem: createMockFn(),
    removeItem: createMockFn(),
    clear: createMockFn(),
};

// Setup mocks only in browser environment
if (typeof window !== 'undefined') {
    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
        value: localStorageMock,
        writable: true,
    });

    // Mock matchMedia for responsive design tests
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query: string) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: createMockFn(),
            removeListener: createMockFn(),
            addEventListener: createMockFn(),
            removeEventListener: createMockFn(),
            dispatchEvent: createMockFn(),
        }),
    });
}

// Mock observers only if they don't exist
if (typeof global !== 'undefined') {
    // Mock ResizeObserver if not available
    if (!global.ResizeObserver) {
        global.ResizeObserver = class MockResizeObserver {
            observe() { }
            unobserve() { }
            disconnect() { }
        };
    }

    // Mock IntersectionObserver if not available
    if (!global.IntersectionObserver) {
        global.IntersectionObserver = class MockIntersectionObserver {
            root = null;
            rootMargin = '';
            thresholds = [];

            constructor(_callback: any, _options?: any) { }

            observe() { }
            unobserve() { }
            disconnect() { }
            takeRecords() { return []; }
        };
    }
}

// Console error suppression
const originalError = console.error;
const suppressedMessages = [
    'Warning: ReactDOM.render is deprecated',
    'Warning: React.createFactory() is deprecated',
];

// Override console.error to suppress known warnings
console.error = (...args: any[]) => {
    const message = args[0];
    if (typeof message === 'string') {
        const shouldSuppress = suppressedMessages.some(suppressedMsg =>
            message.includes(suppressedMsg)
        );
        if (shouldSuppress) {
            return;
        }
    }
    originalError.call(console, ...args);
};

// Export utilities for manual testing
export const testUtils = {
    mockLocalStorage: localStorageMock,
    restoreConsole: () => {
        console.error = originalError;
    },
    createMockFn,
};

// Setup completion message
console.log('🧪 Test environment setup completed');