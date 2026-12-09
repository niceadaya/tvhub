import { cleanText, stripTags } from './text.js'
import { normalizeRemoteUrl } from './url.js'
import { normalizeListItem, normalizePlayUrl } from './maccms.js'

// 酷影聚合（kuyingju.top）自定义接口：不是苹果 CMS 格式。
// 搜索：?ac=search&wd=关键词&pg=页码&src={sid}
// 详情：?ac=detail&id=影片ID&src={sid}
// 搜索返回 { code, list: [{ id, name, pic, remarks, year, area, type, score }] }
// 详情返回 { code, vod: {...}, lines: [{ name, eps: [{ name, url }] }] }，eps 里的 url 已是直出 m3u8，不用再解析。
// sources.js 里 type: 'kyj' 的源走这里；sid 只留在 Worker 服务端，不外泄到浏览器。

export function collectKyjSearchItems(raw) {
  const list = Array.isArray(raw && raw.list) ? raw.list : []
  const seen = new Set()
  const items = []
  for (const rawItem of list.slice(0, 40)) {
    const item = normalizeListItem(toMacItem(rawItem))
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    items.push(item)
  }
  return items
}

export function normalizeKyjVod(vod) {
  return normalizeListItem(toMacItem(vod))
}

export function parseKyjPlayGroups(raw) {
  const lines = Array.isArray(raw && raw.lines) ? raw.lines : []
  const groups = []
  for (const line of lines) {
    const episodes = []
    const eps = Array.isArray(line && line.eps) ? line.eps : []
    eps.forEach((episode, index) => {
      const name = stripTags(cleanText(episode && episode.name, 60)) || '第' + (index + 1) + '集'
      const link = normalizePlayUrl(episode && episode.url)
      if (link) episodes.push({ name, url: link })
    })
    if (!episodes.length) continue
    groups.push({
      name: cleanText(line && line.name, 40) || '线路' + (groups.length + 1),
      episodes
    })
  }
  return groups
}

// 把酷影的字段名翻译成 normalizeListItem 认得的苹果 CMS 字段名。
function toMacItem(raw) {
  if (!raw || typeof raw !== 'object') return null
  return {
    vod_id: raw.id,
    vod_name: raw.name,
    vod_pic: raw.pic,
    vod_year: raw.year,
    vod_area: raw.area,
    type_name: raw.type,
    vod_remarks: raw.remarks,
    vod_score: raw.score
  }
}
