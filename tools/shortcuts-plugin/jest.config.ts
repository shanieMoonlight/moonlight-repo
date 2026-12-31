module.exports = {
  displayName: 'shortcuts-plugin',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  testPathIgnorePatterns: ['[\\\\/]generators[\\\\/](?:.*[\\\\/])?files[\\\\/]'],
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../coverage/tools/shortcuts-plugin',
};
