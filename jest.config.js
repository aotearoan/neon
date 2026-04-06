module.exports = {
  globalSetup: '<rootDir>/test/unit/globalSetup.js',
  setupFiles: ['./test/unit/setup.ts'],
  preset: 'ts-jest/presets/default-esm',
  moduleFileExtensions: ['ts', 'js', 'vue'],
  extensionsToTreatAsEsm: ['.ts', '.vue'],
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },
  transform: {
    '^.+\\.vue$': '<rootDir>/test/unit/vue-preprocessor.cjs',
    '^.+\\.(t|j)s?$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.test.json',
        useESM: true,
      },
    ],
    '^.+\\.svg$': '<rootDir>/test/unit/jest-svg-transformer.cjs',
  },
  transformIgnorePatterns: ['/node_modules/.+.(js)$'],
  roots: ['<rootDir>/src'],
  snapshotSerializers: ['jest-serializer-vue'],
  testMatch: ['**/(components|utils)/**/*.spec.ts'],
  globals: {
    window: true,
    'vue-jest': {
      experimentalCSSCompile: false,
    },
  },
  moduleNameMapper: {
    '@/(.*)': '<rootDir>/src/$1',
  },
  cache: false,
  collectCoverage: true,
  collectCoverageFrom: ['<rootDir>/src/components/**/*.vue', '<rootDir>/src/utils/*.ts', '<rootDir>/src/utils/**/*.ts'],
  coverageDirectory: '<rootDir>/coverage',
  coverageProvider: 'v8',
  coveragePathIgnorePatterns: ['/node_modules/', '/test/', '/dist/'],
  coverageThreshold: {
    global: {
      statements: 99,
      branches: 99,
      functions: 99,
      lines: 99,
    },
  },
};
