// Babel traduce el JSX y los import/export para que Jest (que corre en Node) los entienda.
// Vite no usa este archivo: tiene su propio plugin de React.
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }]
  ]
};
