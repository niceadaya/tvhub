// 影视源：兼容苹果 CMS V10（MacCMS）的采集接口。
// 只要接口支持 ?ac=detail&wd=关键词 与 ?ac=detail&ids=ID，就能加进来。
// 例外：type: 'kyj' 的酷影聚合源不是 CMS 格式，走 src/lib/kuyingju.js 适配器（?ac=search&wd=&src={sid} / ?ac=detail&id=&src={sid}）。
// priority 越小越先请求，数字相同按数组顺序。

export const SOURCES_VERSION = 11

export const SOURCES = [
  { id: 'bfzy', name: '暴风资源', url: 'https://bfzyapi.com/api.php/provide/vod/', priority: 1, enabled: true, note: 'm3u8 直连，速度稳定' },
  { id: '360zy', name: '360资源', url: 'https://360zy.com/api.php/provide/vod/', priority: 2, enabled: true, note: 'm3u8 直连' },
  { id: 'ikun', name: 'iKun资源', url: 'https://ikunzyapi.com/api.php/provide/vod/', priority: 3, enabled: true, note: 'm3u8 直连' },
  { id: 'hhzy', name: '豪华资源', url: 'https://hhzyapi.com/api.php/provide/vod', priority: 3, enabled: true, note: 'MoonTV 默认源，m3u8 与网页线路' },
  { id: 'bdzy', name: '百度云资源', url: 'https://api.apibdzy.com/api.php/provide/vod/', priority: 4, enabled: true, note: 'm3u8 直连' },
  { id: 'mg', name: 'MG资源', url: 'https://caiji.mgzyapi.com/api.php/provide/vod/', priority: 5, enabled: true, note: 'm3u8 直连，另有 mgtv 网页线路，含 4K 片源' },
  { id: 'wujin', name: '无尽资源', url: 'https://api.wujinapi.com/api.php/provide/vod/', priority: 5, enabled: true, note: 'm3u8 直连' },
  { id: 'ruyi', name: '如意资源', url: 'https://cj.rycjapi.com/api.php/provide/vod/', priority: 6, enabled: true, note: '线路多，更新快' },
  { id: 'lzcaiji', name: '量子资源', url: 'https://cj.lzcaiji.com/api.php/provide/vod', priority: 6, enabled: true, note: 'MoonTV 默认源，清单可达' },
  { id: 'xigua', name: '西瓜资源', url: 'https://caiji.xgzyapi.com/api.php/provide/vod/', priority: 6, enabled: true, note: 'm3u8 直连，另有西瓜播放页，以 1080P 为主' },
  { id: 'aidan', name: '爱蛋资源', url: 'https://lovedan.net/api.php/provide/vod/', priority: 7, enabled: true, note: '线路多' },
  { id: 'modu', name: '魔都资源', url: 'https://www.mdzyapi.com/api.php/provide/vod/', priority: 8, enabled: true, note: 'm3u8 直连' },
  { id: 'jisu', name: '极速资源', url: 'https://jszyapi.com/api.php/provide/vod/', priority: 9, enabled: true, note: 'm3u8 与网页线路' },
  { id: 'uku', name: '优酷资源', url: 'https://api.ukuapi.com/api.php/provide/vod/', priority: 10, enabled: true, note: '网页线路为主' },
  { id: 'ffzyapi', name: '非凡新域名', url: 'https://api.ffzyapi.com/api.php/provide/vod', priority: 10, enabled: true, note: 'MoonTV 默认源，HTTPS 新域名' },
  { id: 'hongniu', name: '红牛资源', url: 'https://www.hongniuzy2.com/api.php/provide/vod/', priority: 11, enabled: true, note: '网页线路为主' },
  { id: 'guangsu', name: '光速资源', url: 'https://api.guangsuapi.com/api.php/provide/vod/', priority: 12, enabled: true, note: '网页线路为主' },
  { id: 'ffzy', name: '非凡资源', url: 'http://ffzy5.tv/api.php/provide/vod/', priority: 13, enabled: true, note: '老牌采集站' },
  { id: 'dytt', name: '电影天堂', url: 'http://caiji.dyttzyapi.com/api.php/provide/vod/', priority: 14, enabled: true, note: '老片资源多' },
  { id: 'jinying', name: '金鹰资源', url: 'https://jinyingzy.com/api.php/provide/vod/', priority: 15, enabled: true, note: 'm3u8 直连，新片跟进快' },
  { id: 'iqiyi', name: '爱奇艺资源', url: 'https://iqiyizyapi.com/api.php/provide/vod/', priority: 16, enabled: true, note: '片库偏少，带片头水印' },
  { id: 'yzzy', name: '优质资源', url: 'https://api.yzzy-api.com/inc/apijson.php', priority: 17, enabled: true, note: '十万级片库，m3u8 直连' },
  { id: 'qilin', name: '麒麟影音', url: 'https://www.qlys.cc/api.php/provide/vod/', priority: 18, enabled: true, note: '西瓜线路，m3u8 直连' },
  { id: 'taopian', name: '淘片资源', url: 'https://taopianapi.com/cjapi/mc/vod/json.html', priority: 19, enabled: true, note: '独立片库，m3u8 与网页线路' },
  { id: 'xinlang', name: '新浪资源', url: 'https://api.xinlangapi.com/xinlangapi.php/provide/vod/', priority: 20, enabled: true, note: '与红牛同库，xluuss 独立线路' },
  { id: 'huya', name: '虎牙资源', url: 'https://www.huyaapi.com/api.php/provide/vod/', priority: 21, enabled: true, note: '与红牛同库，huyall 独立线路' },
  { id: 'jingyu', name: '鲸鱼资源', url: 'https://jyzyapi.com/provide/vod', priority: 22, enabled: true, note: '与金鹰同库，kuktxu 线路，接口挂了可顶上' },
  { id: 'yzzy2', name: '优质备用', url: 'https://api.yyzy-tv.vip/inc/apijson.php', priority: 23, enabled: true, note: '与优质资源同库，备用接口' },
  // 2026-12-05 实测新增：均用「庆余年」和「哪吒」双关键词搜过，返回 JSON 且含 m3u8 线路。
  // 辣椒 72/5 条、鲨鱼 81/7 条、森林 48/7 条、番茄 8/8 条；纯 m3u8 版去掉网页播放页，广告更少。
  { id: 'lajiao', name: '辣椒资源', url: 'https://apilj.com/api.php/provide/vod/', priority: 4, enabled: true, note: '21.5万条，m3u8 直连，实测高清' },
  // 2026-12-09 新增：酷影聚合自定义接口（kuyingju.top），非苹果 CMS，走服务端适配器（src/lib/kuyingju.js）。
  // 搜「庆余年」/「哪吒」双关键词实测通过，详情直出 m3u8。高清解析/超清解析两条现返回失败、太乙搜不到，没加。
  { id: 'kyj_gaoqing', name: '酷影高清路线', url: 'https://kuyingju.top/api/kyj.php', type: 'kyj', sid: 'f5dfa47833', priority: 4, enabled: true, note: '聚合接口直出 m3u8，实测庆余年/哪吒' },
  { id: 'kyj_youzhi', name: '酷影优质路线', url: 'https://kuyingju.top/api/kyj.php', type: 'kyj', sid: 'ffabbb7c23', priority: 5, enabled: true, note: '影图库直出 m3u8（1080zyk 线路），实测通过' },
  { id: 'shayu', name: '鲨鱼资源', url: 'https://shayuapi.com/api.php/provide/vod/', priority: 5, enabled: true, note: '26.9万条，m3u8 直连，实测 81 条' },
  { id: 'senlin', name: '森林资源', url: 'https://slapibf.com/api.php/provide/vod/', priority: 6, enabled: true, note: 'm3u8 直连，实测 48 条' },
  { id: 'lzm3u8', name: '量子 m3u8 版', url: 'https://cj.lziapi.com/api.php/provide/vod/from/lzm3u8/', priority: 6, enabled: true, note: '量子纯 m3u8 版，实测 1000 条（上限）' },
  { id: 'fanqie', name: '番茄资源', url: 'https://fqzy.me/api.php/provide/vod/', priority: 7, enabled: true, note: 'fqm3u8 直连，实测 8 条' },
  { id: 'hnm3u8', name: '红牛 m3u8 版', url: 'https://www.hongniuzy2.com/api.php/provide/vod/from/hnm3u8/', priority: 11, enabled: true, note: '红牛纯 m3u8 版，实测 8 条' },
  { id: 'guangsum3u8', name: '光速 m3u8 版', url: 'https://api.guangsuapi.com/api.php/provide/vod/from/gsm3u8/', priority: 12, enabled: true, note: '光速纯 m3u8 版，实测 8 条' },
  { id: 'jinyingm3u8', name: '金鹰 m3u8 版', url: 'https://jyzyapi.com/provide/vod/from/jinyingm3u8/', priority: 15, enabled: true, note: '金鹰纯 m3u8 版，实测 8 条' },
  { id: 'yutu', name: '玉兔资源', url: 'https://apiyutu.com/api.php/provide/vod/', priority: 20, enabled: false, note: 'ytm3u8 直连，但实测慢、偶尔超时，备用' },
  // 2026-12-05 第二批：已有源的纯 m3u8 优化版（from/<播放源名>/），只返回 m3u8 线路，体积更小、广告更少。
  // 均用「庆余年」和「哪吒」双关键词实测通过。百度 m3u8 版实测 4.4s/7.8s 太慢，没加；索尼、快车、天空、爱酷、6U、诺讯、小猫咪、忆梦实测失败，没加。
  { id: 'bfzym3u8', name: '暴风 m3u8 版', url: 'https://bfzyapi.com/api.php/provide/vod/from/bfzym3u8/', priority: 1, enabled: true, note: '暴风纯 m3u8 版，实测 1000/61 条' },
  { id: 'hhm3u8', name: '豪华 m3u8 版', url: 'https://hhzyapi.com/api.php/provide/vod/from/hhm3u8/', priority: 3, enabled: true, note: '豪华纯 m3u8 版，实测 8/25 条' },
  { id: 'wjm3u8', name: '无尽 m3u8 版', url: 'https://api.wujinapi.com/api.php/provide/vod/from/wjm3u8/', priority: 5, enabled: true, note: '无尽纯 m3u8 版，实测 9/28 条，稍慢' },
  { id: 'modum3u8', name: '魔都 m3u8 版', url: 'https://caiji.moduapi.cc/api.php/provide/vod/from/modum3u8/', priority: 8, enabled: true, note: '魔都纯 m3u8 版，实测 3/14 条' },
  { id: 'jsm3u8', name: '极速 m3u8 版', url: 'https://jszyapi.com/api.php/provide/vod/from/jsm3u8/', priority: 9, enabled: true, note: '极速纯 m3u8 版，实测 8/24 条' },
  { id: 'ffm3u8', name: '非凡 m3u8 版', url: 'https://cj.ffzyapi.com/api.php/provide/vod/from/ffm3u8/', priority: 10, enabled: true, note: '非凡纯 m3u8 版，实测 8/16 条' },
  { id: 'dyttm3u8', name: '电影天堂 m3u8 版', url: 'https://caiji.dyttzyapi.com/api.php/provide/vod/from/dyttm3u8/', priority: 14, enabled: true, note: '电影天堂纯 m3u8 版，实测 7/16 条' },
  { id: 'subm3u8', name: '速播 m3u8 版', url: 'https://subocaiji.com/api.php/provide/vod/from/subm3u8/', priority: 28, enabled: true, note: '速播纯 m3u8 版，实测 8/25 条' },
  { id: 'lziapi', name: '量子（镜像）', url: 'https://cj.lziapi.com/api.php/provide/vod', priority: 24, enabled: false, note: 'MoonTV 默认源，与量子资源同内容，默认关闭' },
  { id: 'ikunm3u8', name: 'iKun m3u8 版', url: 'https://ikunzyapi.com/api.php/provide/vod/from/ikm3u8/', priority: 25, enabled: false, note: 'MoonTV 默认源，与 iKun 同源的纯 m3u8 接口，默认关闭' },
  // 以下接口来自同类聚合站的配置，当前各有硬伤，先留作备选，默认关闭。
  { id: 'fuying4k', name: '4K路线', url: 'https://kuyingju.cc/api/fuyingapi.php?fy=4k', priority: 26, enabled: false, note: '旧地址 kuyingju.cc 已 404；新聚合接口见酷影高清/优质路线' },
  { id: 'maoyan', name: '猫眼资源', url: 'https://api.maoyanapi.top/api.php/provide/vod/', priority: 27, enabled: false, note: '可搜索，播放域名在边缘超时' },
  { id: 'subo', name: '速播资源', url: 'https://subocaiji.com/api.php/provide/vod/', priority: 28, enabled: false, note: '可搜索，清单在边缘被拦（444）' },
  { id: 'zuida', name: '最大资源', url: 'https://api.zuidapi.com/api.php/provide/vod/', priority: 29, enabled: false, note: '接口忽略关键词，只能取最新' },
  { id: 'wsyzy', name: '无水印资源', url: 'https://api.wsyzy.net/api.php/provide/vod/', priority: 30, enabled: false, note: '接口不支持关键词搜索' },
  { id: 'suoni', name: '索妮资源', url: 'https://suoniapi.com/api.php/provide/vod/', priority: 31, enabled: false, note: '接口不支持关键词搜索' },
  { id: 'niuniu', name: '牛牛资源', url: 'https://api.niuniuzy.me/api.php/provide/vod/', priority: 32, enabled: false, note: '接口不支持关键词搜索' },
  { id: 'maotai', name: '茅台资源', url: 'https://caiji.maotaizy.cc/api.php/provide/vod/', priority: 33, enabled: false, note: '接口禁止关键词搜索' },
  { id: 'dbzy', name: '豆瓣资源', url: 'https://caiji.dbzy5.com/api.php/provide/vod/', priority: 34, enabled: false, note: '采集域名连接超时' }
]

// 公开给浏览器的只保留展示所需字段：上游地址留在 Worker，配置和接口都不外泄。
export function publicSources() {
  return SOURCES.map(({ id, name, url, priority, enabled, note }) => ({
    id,
    name,
    host: sourceHost(url),
    priority,
    enabled,
    note
  }))
}

function sourceHost(value) {
  try {
    const url = new URL(value)
    return url.hostname + url.pathname
  } catch {
    return ''
  }
}
