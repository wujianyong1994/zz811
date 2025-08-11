console.log('PostCSS config loaded');
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    'postcss-px-to-viewport-8-plugin': {
      viewportWidth: 720, // 设计稿宽度
      // viewportHeight: 1280, // 设计稿高度
      unitPrecision: 5, // 指定`px`转换为视窗单位值的小数位数
      viewportUnit: 'vw', // 指定需要转换成的视窗单位
      selectorBlackList: ['.ignore'], // 指定不转换为视窗单位的类
      minPixelValue: 1, // 小于或等于`1px`时不转换为视窗单位
      mediaQuery: true, // 允许在媒体查询中转换`px`
      exclude: [], // 设置忽略文件，用正则做目录名匹配
    },
  },
}
