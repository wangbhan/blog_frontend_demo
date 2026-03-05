// 站点配置文件
export const siteConfig = {
  // 站点基本信息
  name: "bohan's Blog",
  title: "bohan's Blog - 个人博客",
  description: "一个现代化的个人博客系统，分享技术与生活",

  // 作者信息
  author: {
    name: "bohan",
    email: "602125218@qq.com",
  },

  // 社交链接
  social: {
    github: "https://github.com/wangbhan",
  },

  // 导航链接
  nav: [
    { name: "首页", href: "/" },
    { name: "文章", href: "/articles" },
  ],
};

export type SiteConfig = typeof siteConfig;
