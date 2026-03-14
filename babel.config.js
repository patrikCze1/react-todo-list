const isTest = process.env.NODE_ENV === 'test';

module.exports = {
  plugins: isTest ? [] : ['babel-plugin-react-compiler'],
  presets: [
    ['@babel/preset-env', {targets: {node: 'current'}}],
    '@babel/preset-typescript',
    ['@babel/preset-react', {runtime: 'automatic'}],
  ],
};
