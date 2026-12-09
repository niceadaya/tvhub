// 成人内容过滤：类型 + 标题双判定，后台开关 SHOW_ADULT 控制显隐。
import test from 'node:test'
import assert from 'node:assert/strict'
import { isAdultItem, showAdultEnabled } from '../src/lib/adult.js'

test('成人分类按类型命中', () => {
  assert.equal(isAdultItem({ name: '某某电影', type: '伦理片' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '韩国伦理' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '国产情色' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '成人动漫' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '三级自慰' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '国产自拍' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '日韩无码' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '动漫精品' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '绝美少女' }), true)
  assert.equal(isAdultItem({ name: '某某电影', type: '精品推荐' }), false)
})

test('普通分类不命中', () => {
  assert.equal(isAdultItem({ name: '庆余年', type: '国产剧' }), false)
  assert.equal(isAdultItem({ name: '哪吒之魔童闹海', type: '动画片' }), false)
  assert.equal(isAdultItem({ name: '激情燃烧的岁月', type: '国产剧' }), false)
})

test('类型正常但标题露骨也命中', () => {
  assert.equal(isAdultItem({ name: '美女直播自慰', type: '国产自拍' }), true)
  assert.equal(isAdultItem({ name: '某某会所偷拍', type: '国产剧' }), true)
  assert.equal(isAdultItem({ name: '某某无码片', type: '电影' }), true)
  assert.equal(isAdultItem({ name: 'JUL-972 某某旅行', type: '电影' }), true)
  assert.equal(isAdultItem({ name: 'GACHI-1136 某某', type: '电影' }), true)
})

test('空对象不命中', () => {
  assert.equal(isAdultItem(null), false)
  assert.equal(isAdultItem({}), false)
})

test('后台开关默认隐藏，只认 1/true/yes/on 为展示', () => {
  assert.equal(showAdultEnabled(undefined), false)
  assert.equal(showAdultEnabled({}), false)
  assert.equal(showAdultEnabled({ SHOW_ADULT: '0' }), false)
  assert.equal(showAdultEnabled({ SHOW_ADULT: '1' }), true)
  assert.equal(showAdultEnabled({ SHOW_ADULT: 'true' }), true)
  assert.equal(showAdultEnabled({ SHOW_ADULT: 'ON' }), true)
})
