import type { Config } from 'jest';

const config: Config = {
	testEnvironment: 'jest-environment-jsdom',
	testMatch: ['**/tests/unit/**/*.test.ts?(x)'],
	setupFilesAfterEnv: ['<rootDir>/tests/unit/test-setup.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.jest.json' }]
  },
	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/src/$1',
		'\\.(css|less|scss|sass)$': '<rootDir>/tests/unit/style-mock.js'
	},
	clearMocks: true
};

export default config;


