/* ===========================================================
   站点 Logo
   图标来自 Simple Icons（CC0），三个白底品牌用官方 favicon。
   域名 → 图标文件 + 品牌色，渲染时按 hostname 精确或后缀匹配。
   =========================================================== */
(() => {
  'use strict';

  const LOGOS = {
  'google.com': { src: 'assets/logos/google.svg', hex: '#4285F4', kind: 'mono' },
  'google.com.hk': { src: 'assets/logos/google.svg', hex: '#4285F4', kind: 'mono' },
  'googleapis.com': { src: 'assets/logos/google.svg', hex: '#4285F4', kind: 'mono' },
  'gmail.com': { src: 'assets/logos/gmail.svg', hex: '#EA4335', kind: 'mono' },
  'mail.google.com': { src: 'assets/logos/gmail.svg', hex: '#EA4335', kind: 'mono' },
  'youtube.com': { src: 'assets/logos/youtube.svg', hex: '#FF0000', kind: 'mono' },
  'youtu.be': { src: 'assets/logos/youtube.svg', hex: '#FF0000', kind: 'mono' },
  'github.com': { src: 'assets/logos/github.svg', hex: '#181717', kind: 'mono' },
  'github.io': { src: 'assets/logos/github.svg', hex: '#181717', kind: 'mono' },
  'gitlab.com': { src: 'assets/logos/gitlab.svg', hex: '#FC6D26', kind: 'mono' },
  'gitee.com': { src: 'assets/logos/gitee.svg', hex: '#C71D23', kind: 'mono' },
  'bitbucket.org': { src: 'assets/logos/bitbucket.svg', hex: '#0052CC', kind: 'mono' },
  'bing.com': { src: 'assets/logos/bing.png', hex: null, kind: 'img' },
  'duckduckgo.com': { src: 'assets/logos/duckduckgo.svg', hex: '#DE5833', kind: 'mono' },
  'baidu.com': { src: 'assets/logos/baidu.svg', hex: '#2932E1', kind: 'mono' },
  'bilibili.com': { src: 'assets/logos/bilibili.svg', hex: '#00A1D6', kind: 'mono' },
  'b23.tv': { src: 'assets/logos/bilibili.svg', hex: '#00A1D6', kind: 'mono' },
  'zhihu.com': { src: 'assets/logos/zhihu.svg', hex: '#0084FF', kind: 'mono' },
  'douban.com': { src: 'assets/logos/douban.svg', hex: '#2D963D', kind: 'mono' },
  'weibo.com': { src: 'assets/logos/sinaweibo.svg', hex: '#E6162D', kind: 'mono' },
  'weibo.cn': { src: 'assets/logos/sinaweibo.svg', hex: '#E6162D', kind: 'mono' },
  'juejin.cn': { src: 'assets/logos/juejin.svg', hex: '#007FFF', kind: 'mono' },
  'juejin.im': { src: 'assets/logos/juejin.svg', hex: '#007FFF', kind: 'mono' },
  'xiaohongshu.com': { src: 'assets/logos/xiaohongshu.svg', hex: '#FF2442', kind: 'mono' },
  'taobao.com': { src: 'assets/logos/taobao.svg', hex: '#E94F20', kind: 'mono' },
  'tmall.com': { src: 'assets/logos/taobao.svg', hex: '#E94F20', kind: 'mono' },
  'tmall.hk': { src: 'assets/logos/taobao.svg', hex: '#E94F20', kind: 'mono' },
  'jd.com': { src: 'assets/logos/jd.png', hex: null, kind: 'img' },
  'jd.hk': { src: 'assets/logos/jd.png', hex: null, kind: 'img' },
  '3.cn': { src: 'assets/logos/jd.png', hex: null, kind: 'img' },
  'feishu.cn': { src: 'assets/logos/feishu.png', hex: null, kind: 'img' },
  'larksuite.com': { src: 'assets/logos/feishu.png', hex: null, kind: 'img' },
  'larkoffice.com': { src: 'assets/logos/feishu.png', hex: null, kind: 'img' },
  'feishu.net': { src: 'assets/logos/feishu.png', hex: null, kind: 'img' },
  '163.com': { src: 'assets/logos/neteasecloudmusic.svg', hex: '#D43C33', kind: 'mono' },
  'music.163.com': { src: 'assets/logos/neteasecloudmusic.svg', hex: '#D43C33', kind: 'mono' },
  'qq.com': { src: 'assets/logos/tencentqq.svg', hex: '#1EBAFC', kind: 'mono' },
  'tencent.com': { src: 'assets/logos/tencentqq.svg', hex: '#1EBAFC', kind: 'mono' },
  'weixin.qq.com': { src: 'assets/logos/wechat.svg', hex: '#07C160', kind: 'mono' },
  'mp.weixin.qq.com': { src: 'assets/logos/wechat.svg', hex: '#07C160', kind: 'mono' },
  'wechat.com': { src: 'assets/logos/wechat.svg', hex: '#07C160', kind: 'mono' },
  'aliyun.com': { src: 'assets/logos/alibabacloud.svg', hex: '#FF6A00', kind: 'mono' },
  'alibabacloud.com': { src: 'assets/logos/alibabacloud.svg', hex: '#FF6A00', kind: 'mono' },
  'v2ex.com': { src: 'assets/logos/v2ex.svg', hex: '#1F1F1F', kind: 'mono' },
  'csdn.net': { src: 'assets/logos/csdn.svg', hex: '#FC5531', kind: 'mono' },
  'tiktok.com': { src: 'assets/logos/tiktok.svg', hex: '#000000', kind: 'mono' },
  'douyin.com': { src: 'assets/logos/tiktok.svg', hex: '#000000', kind: 'mono' },
  'kuaishou.com': { src: 'assets/logos/kuaishou.svg', hex: '#FF4906', kind: 'mono' },
  'stackoverflow.com': { src: 'assets/logos/stackoverflow.svg', hex: '#F58025', kind: 'mono' },
  'developer.mozilla.org': { src: 'assets/logos/mdnwebdocs.svg', hex: '#000000', kind: 'mono' },
  'mdn.mozilla.org': { src: 'assets/logos/mdnwebdocs.svg', hex: '#000000', kind: 'mono' },
  'npmjs.com': { src: 'assets/logos/npm.svg', hex: '#CB3837', kind: 'mono' },
  'npmjs.org': { src: 'assets/logos/npm.svg', hex: '#CB3837', kind: 'mono' },
  'pnpm.io': { src: 'assets/logos/pnpm.svg', hex: '#F69220', kind: 'mono' },
  'yarnpkg.com': { src: 'assets/logos/yarn.svg', hex: '#2C8EBB', kind: 'mono' },
  'docker.com': { src: 'assets/logos/docker.svg', hex: '#2496ED', kind: 'mono' },
  'hub.docker.com': { src: 'assets/logos/docker.svg', hex: '#2496ED', kind: 'mono' },
  'aws.amazon.com': { src: 'assets/logos/amazonwebservices.svg', hex: '#232F3E', kind: 'mono' },
  'amazonaws.com': { src: 'assets/logos/amazonwebservices.svg', hex: '#232F3E', kind: 'mono' },
  'amazon.com': { src: 'assets/logos/amazonwebservices.svg', hex: '#232F3E', kind: 'mono' },
  'azure.microsoft.com': { src: 'assets/logos/microsoftazure.svg', hex: '#0078D4', kind: 'mono' },
  'portal.azure.com': { src: 'assets/logos/microsoftazure.svg', hex: '#0078D4', kind: 'mono' },
  'cloud.tencent.com': { src: 'assets/logos/cloud.svg', hex: '#0052D9', kind: 'mono' },
  'console.cloud.tencent.com': { src: 'assets/logos/cloud.svg', hex: '#0052D9', kind: 'mono' },
  'cloud.google.com': { src: 'assets/logos/googlecloud.svg', hex: '#4285F4', kind: 'mono' },
  'console.cloud.google.com': { src: 'assets/logos/googlecloud.svg', hex: '#4285F4', kind: 'mono' },
  'huaweicloud.com': { src: 'assets/logos/huawei.svg', hex: '#CF0A2C', kind: 'mono' },
  'notion.so': { src: 'assets/logos/notion.svg', hex: '#000000', kind: 'mono' },
  'notion.site': { src: 'assets/logos/notion.svg', hex: '#000000', kind: 'mono' },
  'figma.com': { src: 'assets/logos/figma.svg', hex: '#F24E1E', kind: 'mono' },
  'dribbble.com': { src: 'assets/logos/dribbble.svg', hex: '#EA4C89', kind: 'mono' },
  'behance.net': { src: 'assets/logos/behance.svg', hex: '#1769FF', kind: 'mono' },
  'medium.com': { src: 'assets/logos/medium.svg', hex: '#000000', kind: 'mono' },
  'ycombinator.com': { src: 'assets/logos/ycombinator.svg', hex: '#F0652F', kind: 'mono' },
  'reddit.com': { src: 'assets/logos/reddit.svg', hex: '#FF4500', kind: 'mono' },
  'discord.com': { src: 'assets/logos/discord.svg', hex: '#5865F2', kind: 'mono' },
  'discord.gg': { src: 'assets/logos/discord.svg', hex: '#5865F2', kind: 'mono' },
  'slack.com': { src: 'assets/logos/slack.svg', hex: '#4A154B', kind: 'mono' },
  'telegram.org': { src: 'assets/logos/telegram.svg', hex: '#26A5E4', kind: 'mono' },
  't.me': { src: 'assets/logos/telegram.svg', hex: '#26A5E4', kind: 'mono' },
  'netflix.com': { src: 'assets/logos/netflix.svg', hex: '#E50914', kind: 'mono' },
  'spotify.com': { src: 'assets/logos/spotify.svg', hex: '#1ED760', kind: 'mono' },
  'twitch.tv': { src: 'assets/logos/twitch.svg', hex: '#9146FF', kind: 'mono' },
  'steampowered.com': { src: 'assets/logos/steam.svg', hex: '#000000', kind: 'mono' },
  'steamcommunity.com': { src: 'assets/logos/steam.svg', hex: '#000000', kind: 'mono' },
  'pixiv.net': { src: 'assets/logos/pixiv.svg', hex: '#0096FA', kind: 'mono' },
  'anthropic.com': { src: 'assets/logos/anthropic.svg', hex: '#191919', kind: 'mono' },
  'claude.ai': { src: 'assets/logos/claude.svg', hex: '#D97757', kind: 'mono' },
  'openai.com': { src: 'assets/logos/openai.svg', hex: '#412991', kind: 'mono' },
  'chatgpt.com': { src: 'assets/logos/openai.svg', hex: '#412991', kind: 'mono' },
  'chat.openai.com': { src: 'assets/logos/openai.svg', hex: '#412991', kind: 'mono' },
  'huggingface.co': { src: 'assets/logos/huggingface.svg', hex: '#FFD21E', kind: 'mono' },
  'deepseek.com': { src: 'assets/logos/deepseek.svg', hex: '#4D6BFE', kind: 'mono' },
  'gemini.google.com': { src: 'assets/logos/googlegemini.svg', hex: '#8E75B2', kind: 'mono' },
  'perplexity.ai': { src: 'assets/logos/perplexity.svg', hex: '#1FB8CD', kind: 'mono' },
  'vercel.com': { src: 'assets/logos/vercel.svg', hex: '#000000', kind: 'mono' },
  'netlify.com': { src: 'assets/logos/netlify.svg', hex: '#00C7B7', kind: 'mono' },
  'netlify.app': { src: 'assets/logos/netlify.svg', hex: '#00C7B7', kind: 'mono' },
  'cloudflare.com': { src: 'assets/logos/cloudflare.svg', hex: '#F38020', kind: 'mono' },
  'digitalocean.com': { src: 'assets/logos/digitalocean.svg', hex: '#0080FF', kind: 'mono' },
  'linear.app': { src: 'assets/logos/linear.svg', hex: '#5E6AD2', kind: 'mono' },
  'obsidian.md': { src: 'assets/logos/obsidian.svg', hex: '#7C3AED', kind: 'mono' },
  'apple.com': { src: 'assets/logos/apple.svg', hex: '#000000', kind: 'mono' },
  'x.com': { src: 'assets/logos/x.svg', hex: '#000000', kind: 'mono' },
  'twitter.com': { src: 'assets/logos/x.svg', hex: '#000000', kind: 'mono' },
  'wikipedia.org': { src: 'assets/logos/wikipedia.svg', hex: '#000000', kind: 'mono' },
  'zh.wikipedia.org': { src: 'assets/logos/wikipedia.svg', hex: '#000000', kind: 'mono' },
  'proton.me': { src: 'assets/logos/protonmail.svg', hex: '#6D4AFF', kind: 'mono' },
  'protonmail.com': { src: 'assets/logos/protonmail.svg', hex: '#6D4AFF', kind: 'mono' },
  'linkedin.com': { src: 'assets/logos/linkedin.svg', hex: '#0A66C2', kind: 'mono' },
  'instagram.com': { src: 'assets/logos/instagram.svg', hex: '#FF0069', kind: 'mono' },
  'facebook.com': { src: 'assets/logos/facebook.svg', hex: '#0866FF', kind: 'mono' },
  'fb.com': { src: 'assets/logos/facebook.svg', hex: '#0866FF', kind: 'mono' },
  'whatsapp.com': { src: 'assets/logos/whatsapp.svg', hex: '#25D366', kind: 'mono' },
  'web.whatsapp.com': { src: 'assets/logos/whatsapp.svg', hex: '#25D366', kind: 'mono' },
  'paypal.com': { src: 'assets/logos/paypal.svg', hex: '#003087', kind: 'mono' },
  'alipay.com': { src: 'assets/logos/alipay.svg', hex: '#1677FF', kind: 'mono' },
  'alipay.com.cn': { src: 'assets/logos/alipay.svg', hex: '#1677FF', kind: 'mono' },
  'huawei.com': { src: 'assets/logos/huawei.svg', hex: '#FF0000', kind: 'mono' },
  'xiaomi.com': { src: 'assets/logos/xiaomi.svg', hex: '#FF6900', kind: 'mono' },
  'mi.com': { src: 'assets/logos/xiaomi.svg', hex: '#FF6900', kind: 'mono' },
  'unsplash.com': { src: 'assets/logos/unsplash.svg', hex: '#000000', kind: 'mono' },
  'imdb.com': { src: 'assets/logos/imdb.svg', hex: '#F5C518', kind: 'mono' },
  'quora.com': { src: 'assets/logos/quora.svg', hex: '#B92B27', kind: 'mono' },
  'drive.google.com': { src: 'assets/logos/googledrive.svg', hex: '#4285F4', kind: 'mono' },
  'docs.google.com': { src: 'assets/logos/googledocs.svg', hex: '#4285F4', kind: 'mono' },
  'calendar.google.com': { src: 'assets/logos/googlecalendar.svg', hex: '#4285F4', kind: 'mono' },
  'maps.google.com': { src: 'assets/logos/googlemaps.svg', hex: '#4285F4', kind: 'mono' },
  'deepl.com': { src: 'assets/logos/deepl.svg', hex: '#0F2B46', kind: 'mono' },
  'canva.com': { src: 'assets/logos/canva.svg', hex: '#00C4CC', kind: 'mono' },
  'bsky.app': { src: 'assets/logos/bluesky.svg', hex: '#0285FF', kind: 'mono' },
  'threads.net': { src: 'assets/logos/threads.svg', hex: '#000000', kind: 'mono' },
  'mastodon.social': { src: 'assets/logos/mastodon.svg', hex: '#6364FF', kind: 'mono' },
  'brew.sh': { src: 'assets/logos/homebrew.svg', hex: '#FBB040', kind: 'mono' },
  'nodejs.org': { src: 'assets/logos/nodedotjs.svg', hex: '#5FA04E', kind: 'mono' },
  'typescriptlang.org': { src: 'assets/logos/typescript.svg', hex: '#3178C6', kind: 'mono' },
  'python.org': { src: 'assets/logos/python.svg', hex: '#3776AB', kind: 'mono' },
  'rust-lang.org': { src: 'assets/logos/rust.svg', hex: '#000000', kind: 'mono' },
  'php.net': { src: 'assets/logos/php.svg', hex: '#777BB4', kind: 'mono' },
  'jquery.com': { src: 'assets/logos/jquery.svg', hex: '#0769AD', kind: 'mono' },
  'sass-lang.com': { src: 'assets/logos/sass.svg', hex: '#CC6699', kind: 'mono' },
  'tailwindcss.com': { src: 'assets/logos/tailwindcss.svg', hex: '#06B6D4', kind: 'mono' },
  'webpack.js.org': { src: 'assets/logos/webpack.svg', hex: '#8DD6F9', kind: 'mono' },
  'vitejs.dev': { src: 'assets/logos/vite.svg', hex: '#646CFF', kind: 'mono' },
  'vite.dev': { src: 'assets/logos/vite.svg', hex: '#646CFF', kind: 'mono' },
  'ant.design': { src: 'assets/logos/antdesign.svg', hex: '#0170FE', kind: 'mono' },
  'redis.io': { src: 'assets/logos/redis.svg', hex: '#FF4438', kind: 'mono' },
  'mysql.com': { src: 'assets/logos/mysql.svg', hex: '#4479A1', kind: 'mono' },
  'postgresql.org': { src: 'assets/logos/postgresql.svg', hex: '#4169E1', kind: 'mono' },
  'mongodb.com': { src: 'assets/logos/mongodb.svg', hex: '#47A248', kind: 'mono' },
  'kernel.org': { src: 'assets/logos/linux.svg', hex: '#FCC624', kind: 'mono' },
  'ubuntu.com': { src: 'assets/logos/ubuntu.svg', hex: '#E95420', kind: 'mono' },
  'kubernetes.io': { src: 'assets/logos/kubernetes.svg', hex: '#326CE5', kind: 'mono' },
  'nginx.org': { src: 'assets/logos/nginx.svg', hex: '#009639', kind: 'mono' },
  'spring.io': { src: 'assets/logos/spring.svg', hex: '#6DB33F', kind: 'mono' },
  'openjdk.org': { src: 'assets/logos/openjdk.svg', hex: '#000000', kind: 'mono' }
  };

  /** 按 URL 找对应 logo；没有就返回 null（调用方兜底色块 + 首字母） */
  function findLogo(url) {
    let host;
    try {
      host = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
    } catch {
      return null;
    }
    if (LOGOS[host]) return LOGOS[host];
    // 逐级去掉子域名再试：a.b.example.com → b.example.com → example.com
    const parts = host.split('.');
    for (let i = 1; i < parts.length - 1; i++) {
      const rest = parts.slice(i).join('.');
      if (LOGOS[rest]) return LOGOS[rest];
    }
    return null;
  }

  /** 品牌色转成柔和渐变，给色块当底 */
  function logoBg(hex) {
    if (!hex) return 'linear-gradient(145deg, #6b7280, #4b5563)';
    const c = hex.replace('#', '');
    const r = parseInt(c.slice(0, 2), 16);
    const g = parseInt(c.slice(2, 4), 16);
    const b = parseInt(c.slice(4, 6), 16);
    const mix = (v, t) => Math.round(v + (255 - v) * t);
    const light = `rgb(${mix(r, 0.16)}, ${mix(g, 0.16)}, ${mix(b, 0.16)})`;
    const dark = `rgb(${Math.round(r * 0.82)}, ${Math.round(g * 0.82)}, ${Math.round(b * 0.82)})`;
    return `linear-gradient(145deg, ${light}, ${dark})`;
  }

  window.StartPageLogos = { LOGOS, findLogo, logoBg };
})();
