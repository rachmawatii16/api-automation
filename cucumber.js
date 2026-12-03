module.exports = {
  default: {
    paths: ['feature/**/*.feature'],
    require: ['steps/**/*.js'],
    format: ['progress'],
    parallel: 1,
  },
};
