---
title: 你好，世界
date: 2026-12-06 11:20:00
updated: 2026-12-06 11:20:00
categories: 随笔
tags:
  - 开始
  - Hexo
description: 博客的第一篇文章，顺便记录一下这个主题的常用写法。
---

这是博客的第一篇文章。主题已经跑起来了，剩下的就是慢慢往里填东西。

## 写一篇新文章

```bash
hexo new "文章标题"
```

文章会生成在 `source/_posts/` 目录下，用 Markdown 写就行。

## 本地预览

```bash
hexo server
```

默认地址是 <http://localhost:4000>，改完保存刷新即可，不用重新构建。

## 生成静态文件

```bash
hexo generate
```

生成结果在 `public/` 目录，把这个目录丢到任意静态托管上就能访问了。

{% note info flat %}
这篇文章本身也是模板：可以直接改标题和内容，也可以删掉换成你自己的第一篇文章。
{% endnote %}

## 主题常用标签

**提示块**

```
{% note warning flat %}
这是一条提醒
{% endnote %}
```

**文字标签**：{% label 重点 blue %} {% label 新 pink %}

**按钮**：{% btn https://hexo.io/, Hexo 文档, fas fa-book, outline %}

**折叠内容**

```
{% hideToggle 点开看看 %}
里面可以放比较长的内容。
{% endhideToggle %}
```

## 待办

- [x] 搭好 Hexo
- [x] 换上 bcxm 主题
- [ ] 改掉站点标题、头像和社交链接
- [ ] 写第一篇真正想写的文章
