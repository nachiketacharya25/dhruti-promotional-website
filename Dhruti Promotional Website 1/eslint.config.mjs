import next from 'eslint-config-next';

// eslint-config-next's default export is already a flat-config array.
export default [
  ...next,
  { ignores: ['.next/**', 'out/**', 'node_modules/**'] },
];
