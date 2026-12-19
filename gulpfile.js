const gulp = require('gulp')
const cp = require('child_process')
const BrowserSync = require('browser-sync')
const replace = require('gulp-replace')

const browserSync = BrowserSync.create()
const hugoBin = process.env.HUGO_BINARY || 'hugo'
const defaultArgs = ['-d', '../dist', '-s', 'site']

gulp.task('hugo', (cb) => buildSite(cb))
gulp.task('hugo-preview', (cb) => buildSite(cb, ['--buildDrafts', '--buildFuture']))

gulp.task('cms', () => {
  const remote = process.env.REPOSITORY_URL || cp.execSync('git remote get-url origin', { encoding: 'utf-8' })
  const repo = remote.trim().replace(/^.*github\.com[:/]/, '').replace(/\.git$/, '')
  return gulp.src('./src/admin/*')
    .pipe(replace('<% GITHUB_REPOSITORY %>', repo))
    .pipe(gulp.dest('./dist/admin'))
    .pipe(browserSync.stream())
})

gulp.task('build', gulp.parallel('hugo', 'cms'))
gulp.task('build-preview', gulp.parallel('hugo-preview', 'cms'))

gulp.task('server', gulp.series('build', (done) => {
  browserSync.init({
    server: {
      baseDir: './dist'
    }
  })
  gulp.watch('./src/admin/*', gulp.series('cms'))
  gulp.watch('./site/**/*', gulp.series('hugo'))
  done()
}))

function buildSite (cb, options) {
  const args = options ? defaultArgs.concat(options) : defaultArgs
  return cp.spawn(hugoBin, args, { stdio: 'inherit' }).on('close', (code) => {
    if (code === 0) {
      browserSync.reload('notify:false')
      cb()
    } else {
      browserSync.notify('Hugo build failed :(')
      cb(new Error('Hugo build failed'))
    }
  })
}
