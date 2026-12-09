// 成人内容过滤：后台开关 + 判定规则。
// 开关是 Worker 的环境变量 SHOW_ADULT：填 1/true/yes/on 时正常展示，不填或填 0 时隐藏。
// TvHub 没有登录后台，所以开关放在 Cloudflare 控制台 Worker → Settings → Variables and Secrets，
// 改完一分钟内生效，不用发版。默认隐藏：不配变量就是隐藏，只想放开时才显式配 SHOW_ADULT=1。

const SHOW_VALUES = new Set(['1', 'true', 'yes', 'on'])

export function showAdultEnabled(env) {
  const value = String((env && env.SHOW_ADULT) || '').trim().toLowerCase()
  return SHOW_VALUES.has(value)
}

// 类型里的成人分类：采集站的类目名。词表是 2026-12-09 从 360zy/辣椒/鲨鱼/森林/番茄/暴风/量子/虎牙/豪华
// 的 ac=list 类目里实测采出来的；另见 browse.js 的 EXCLUDE_TYPE，片库本来就排除了其中一部分。
// 注意：不用裸「精品」「网红」「主播」这种歧义词，只收「动漫精品」「欧美精品」这类成人区固定搭配。
const ADULT_TYPE_RE = /伦理|理论|情色|色情|限制级|三级|写真|福利|里番|成人|人妻|擦边|自拍|自慰|偷拍|偷窥|无码|有码|女优|熟女|少女|萝莉|强奸|乱伦|诱惑|巨乳|爆乳|美乳|丝袜|制服|约炮|援交|偷情|调教|迷奸|男同|女同|素人|探花|流出|口交|动漫精品|欧美精品|日本精品|亚洲精品|国产精品|高清精品/

// 标题里的露骨词 + 番号（JUL-972 / GACHI-1136 这类字母+数字的番号）：
// 有些源把成人片挂在普通类型下，只看类型会漏网，标题也要拦一道。
// 只收无歧义的露骨词和番号格式，不收「激情」这种也可能出现在正经片名里的词。
const ADULT_TITLE_RE = /自慰|偷拍|偷窥|自拍|啪啪|自摸|自插|口交|性交|做爱|性爱|潮吹|露点|无码|有码|灌逼|扣逼|[A-Z]{2,6}-\d{2,4}/

export function isAdultItem(item) {
  if (!item || typeof item !== 'object') return false
  if (ADULT_TYPE_RE.test(String(item.type || ''))) return true
  return ADULT_TITLE_RE.test(String(item.name || ''))
}
