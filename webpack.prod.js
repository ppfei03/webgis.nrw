const webpack = require('webpack');
const merge = require('webpack-merge');
const common = require('./webpack.common.js');

// Avoid the legacy UglifyJS pass on the large embedded GeoJSON datasets.
module.exports = merge(common, {
  plugins: [new webpack.DefinePlugin({
    'process.env.NODE_ENV': JSON.stringify('production')
  })]
});
