const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack'); // Make sure webpack is required
require('dotenv').config(); // Load environment variables from .env file into process.env

const pages = require('./frontend/src/pageMeta.json');

const SITE_URL = 'https://foxdogdevelopment.com';

// GitHub Pages serves about.html at /about with a 200. Without a real file per route, every deep link
// goes through 404.html, and search engines will not index a URL that answers 404.
// Adding a route to AppRoutes.js means adding it to pageMeta.json too.
const pageHtml = pages.map(({ path: route, file, title, description }) => new HtmlWebpackPlugin({
  template: './index.html',
  favicon: './favicon.ico',
  filename: file,
  title,
  description,
  canonical: SITE_URL + route
}));

const textFile = (filename, templateContent) => new HtmlWebpackPlugin({
  filename,
  templateContent,
  inject: false,
  minify: false
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path: route }) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

module.exports = {
  entry: './frontend/src/index.js',
  output: {
    path: path.join(__dirname, '/build'),
    filename: 'bundle.js',
    publicPath: '/'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        use: [
          {
            loader: 'file-loader',
            options: {
              outputPath: 'images',
              name: '[name].[ext]'
            }
          }
        ]
      },
      {
        test: /\.pdf$/i,
        use: [
          {
            loader: 'file-loader',
            options: {
              outputPath: 'docs',
              name: '[name].[ext]'
            }
          }
        ]
      }
    ]
  },
  plugins: [
    ...pageHtml,
    textFile('sitemap.xml', sitemap),
    textFile('robots.txt', robots),
    // DefinePlugin to expose environment variables to your application
    new webpack.DefinePlugin({
      'process.env': Object.keys(process.env).reduce((env, key) => {
        if (key.startsWith('REACT_APP_')) { // Ensuring only variables starting with REACT_APP_ are included
          env[key] = JSON.stringify(process.env[key]);
        }
        return env;
      }, {}),
      'process.env.PUBLIC_URL': JSON.stringify('/') // Assuming you want to define this as well
    })
  ],
  devServer: {
    historyApiFallback: true,
    static: './build',
    hot: false,
  }
};
