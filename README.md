# 栈间笔记

季程跃的个人博客，记录技术笔记、唐诗宋词、毛泽东诗词与人生感悟。

## 本地预览

使用 Node.js 18 或以上版本，在仓库根目录执行以下命令。

```sh
npm run dev
```

在浏览器打开终端显示的地址，默认是 `http://127.0.0.1:8080`。编辑后刷新页面即可看到更新。

## 新增文章

在 `static/blog-content.js` 的 `window.blogPosts` 数组里添加一条记录。示例如下。

```js
{
  slug: 'binary-search-boundaries',
  category: 'algorithm',
  title: '二分查找的边界如何收缩',
  summary: '用左闭右开区间推导每次更新后的搜索范围。',
  date: '2026-12-01',
  minutes: 3,
  sections: [
    {
      heading: '确定区间',
      paragraphs: ['用 [low, high) 表示仍有可能包含答案的范围。'],
      code: 'let low = 0, high = nums.length'
    }
  ]
}
```

`slug` 使用唯一的小写英文、数字和连字符。首次发布后保留它，已分享的文章链接便能持续使用。`date` 使用 YYYY-MM-DD，列表按日期从新到旧排列。`minutes` 填写预计阅读分钟数。每个小节可以写多段文字，`code` 可省略。诗词可用 `poet` 注明原作者，分行原文放在小节的 `verse` 数组里。示例文章可以直接替换为自己的内容。

| 栏目 | category |
| --- | --- |
| 算法 | algorithm |
| Java | java |
| 数据库 | database |
| 缓存 | cache |
| Netty 网络编程 | netty |
| 消息队列 | mq |
| Spring 全家桶 | spring |
| 大模型 Agent | agent |
| 诗词收藏 | poetry |
| 人生感悟 | life |

首页精选的文章由 `static/blog.js` 中的 `feature` 指定。栏目列表、归档和搜索结果会自动纳入新增文章。

## 检查与构建

```sh
npm test
npm run build
```

构建后的 `dist/` 包含完整的静态站点。GitHub Pages 也可以直接使用当前分支的仓库根目录。文章地址采用 `#/post/文章标识`，可以直接分享和刷新。
