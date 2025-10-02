const { src, dest, watch, series } = require('gulp');
const sass = require('gulp-sass')(require('node-sass')); // set compiler explicitly

function css() {
  return src('src/*.scss')
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(dest('dist/css'));
}

function dev() {
  watch('src/*.scss', css);
}

exports.default = series(css, dev);