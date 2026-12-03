import path from 'node:path';
import { fileURLToPath } from 'node:url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    mode: isProd ? 'production' : 'development',
    devtool: isProd ? 'source-map' : 'inline-source-map',
    entry: {
      app: './src/index.js',
    },
    output: {
      filename: isProd ? '[name].[contenthash:8].bundle.js' : '[name].bundle.js',
      chunkFilename: isProd ? '[name].[id].[contenthash:8].chunk.js' : '[name].[id].chunk.js',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.html$/i,
          loader: 'html-loader',
        },
        {
          test: /\.(svg|png|jpe?g|gif|webp)$/i,
          type: 'asset/resource',
        },
      ],
    },
    devServer: {
      static: './dist',
    },
    plugins: [
      new HtmlWebpackPlugin({
        title: 'Todo List',
        template: './src/template.html',
      }),
    ],
  };
};