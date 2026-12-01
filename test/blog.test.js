const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const root = path.join(__dirname, '..')

test('the homepage has all local scripts, icons and stylesheets', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  const assets = html.matchAll(/(?:href|src)="(static\/[^"]+)"/g)
  for (const [, asset] of assets) assert.ok(fs.existsSync(path.join(root, asset.split('?')[0])), asset)
})

test('each article has a readable body and a unique permanent address', () => {
  const context = { window: {} }
  vm.runInNewContext(fs.readFileSync(path.join(root, 'static/blog-content.js'), 'utf8'), context)
  const posts = context.window.blogPosts
  assert.ok(Array.isArray(posts) && posts.length)
  const slugs = new Set()
  for (const post of posts) {
    assert.match(post.slug, /^[a-z0-9-]+$/)
    assert.ok(!slugs.has(post.slug), '重复的文章地址 ' + post.slug)
    slugs.add(post.slug)
    for (const key of ['title', 'category', 'summary']) assert.ok(post[key]?.trim(), post.slug)
    assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(post.minutes > 0)
    assert.ok(post.sections?.length, post.slug)
    for (const section of post.sections) {
      const isPoemText = post.category === 'poetry' && section === post.sections[0] && section.verse?.length
      if (isPoemText) assert.equal(section.heading, '', post.slug)
      else assert.ok(section.heading?.trim(), post.slug)
      assert.ok(Array.isArray(section.paragraphs), post.slug)
      if (section.verse) {
        assert.ok(Array.isArray(section.verse) && section.verse.some(line => line.trim()), post.slug)
        assert.ok(section.verse.every(line => typeof line === 'string'), post.slug)
      }
      assert.ok(section.paragraphs.length || section.code?.trim() || section.verse?.length, post.slug)
    }
  }
})
