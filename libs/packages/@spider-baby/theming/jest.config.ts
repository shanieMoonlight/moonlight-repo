export default {
  displayName: 'theming',
  preset: '../../../../jest.preset.js',
  setupFilesAfterEnv: ['<rootDir>/src/test-setup.ts'],
  coverageDirectory: '../../../../coverage/libs/packages/@spider-baby/theming',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },
moduleNameMapper: {
  '^@spider-baby/material-theming$': '<rootDir>/src/index.ts',
  '^@spider-baby/material-theming/config$': '<rootDir>/config/src/index.ts',
  '^@spider-baby/material-theming/components$': '<rootDir>/components/src/index.ts',
  '^@spider-baby/material-theming/customizer$': '<rootDir>/customizer/src/index.ts',
  '^@spider-baby/material-theming/directives$': '<rootDir>/directives/src/index.ts',
  '^@spider-baby/material-theming/init$': '<rootDir>/init/src/index.ts',
  '^@spider-baby/material-theming/service$': '<rootDir>/service/src/index.ts',
  '^@spider-baby/material-theming/showcase$': '<rootDir>/showcase/src/index.ts',
  '^@spider-baby/material-theming/ui$': '<rootDir>/ui/src/index.ts',
  '^@spider-baby/material-theming/utils$': '<rootDir>/utils/src/index.ts',
  '^@spider-baby/ssr-storage$': '<rootDir>/../ssr/storage/src/index.ts',
  '^@spider-baby/utils-testing$': '<rootDir>/../../../utils/testing/src/index.ts',
  '^@spider-baby/utils-memoization$': '<rootDir>/../../../utils/memoization/src/index.ts',
},
  transformIgnorePatterns: [
    // 'node_modules/(?!.*\\.mjs$|@material/material-color-utilities)',
    // 'node_modules/(?!(\\@spider-baby|@material/material-color-utilities)/)'transformIgnorePatterns: [
    // 'node_modules/(?!@angular|@material/material-color-utilities|ngx-highlightjs)'
  'node_modules/(?!@angular|@material/material-color-utilities|ngx-highlightjs|@testing-library|@spider-baby)'
  ],
  snapshotSerializers: [
    'jest-preset-angular/build/serializers/no-ng-attributes',
    'jest-preset-angular/build/serializers/ng-snapshot',
    'jest-preset-angular/build/serializers/html-comment',
  ],
};
