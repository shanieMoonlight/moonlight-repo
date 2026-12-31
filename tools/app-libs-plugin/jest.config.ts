module.exports = {
  displayName: 'app-libs-plugin',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  testPathIgnorePatterns: ['[\\\\/]generators[\\\\/](?:.*[\\\\/])?files[\\\\/]'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'], // Add this line
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../coverage/tools/app-libs-plugin',
};
