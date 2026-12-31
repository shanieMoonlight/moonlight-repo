module.exports = {
  displayName: 'demo-plugin',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  testPathIgnorePatterns: ['[\\\\/]generators[\\\\/](?:.*[\\\\/])?files[\\\\/]'],
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../coverage/tools/demo-plugin',
};
