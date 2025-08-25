const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const uglify = require("gulp-uglify");
const imageMin = require('gulp-imagemin');


gulp.task("sass", function () {
  return gulp
    .src("./src/styles/*.scss")
    .pipe(sass().on("error", sass.logError))
    .pipe(sass({ outputStyle: "compressed" }))
    .pipe(gulp.dest("./dist/styles"));
});

gulp.task("scripts", function () {
  return gulp
    .src("./src/scripts/*.js")
    .pipe(uglify())
    .pipe(gulp.dest("./dist/scripts"));
});

gulp.task('imagemin', function() {
    return gulp
    .src('./src/imagens/**/*.{jpeg, jpg}')
    .pipe(imageMin())
    .pipe(gulp.dest('./dist/imagens'))
});

gulp.task("watch", function () {
  gulp.watch("src/styles/*.scss", gulp.series("sass"));
  gulp.watch("src/scripts/*.js", gulp.series("scripts"));
});

gulp.task("default", gulp.parallel("sass", "scripts", "watch", "imagemin"));
