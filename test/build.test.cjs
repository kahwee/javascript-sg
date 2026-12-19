const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { test } = require('node:test')

test('Hugo produces the index, post listing and not-found page', () => {
  for (const route of ['index.html', 'post/index.html', '404.html']) {
    const html = readFileSync(`dist/${route}`, 'utf8')
    assert.match(html, /<html/)
    assert.match(html, /<title[^>]*>[^<]+/)
    assert.match(html, /<body/)
  }
})

test('CMS template is copied and repository placeholder is consumed', () => {
  const admin = readFileSync('dist/admin/index.html', 'utf8')
  assert.match(admin, /<html/)
  assert.doesNotMatch(admin, /<% GITHUB_REPOSITORY %>/)
  const config = readFileSync('dist/admin/config.yml', 'utf8')
  assert.match(config, /repo: [^\s/]+\/[^\s/]+/)
})

test('built theme stylesheet retains authored navigation and code styles', () => {
  const css = readFileSync('dist/css/index.css', 'utf8')
  assert.match(css, /\.navbar/)
  assert.match(css, /\.hljs/)
  assert.equal(css, readFileSync('site/themes/embryo/static/css/index.css', 'utf8'))
})
