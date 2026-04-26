# 个人求职网站（Next.js）

这是一个用于**求职展示**的个人网站，内容以你的真实简历为准，重点呈现：

- 个人定位
- 教育背景
- 核心能力
- 项目经历
- 学术成果与校园经历
- 生活记录
- 联系方式

项目已按可直接部署到 **Vercel** 的方式搭建。

---

## 1. 技术栈

- Next.js 16（App Router）
- TypeScript
- CSS（自定义视觉风格）
- ESLint

---

## 2. 当前页面结构

页面文件：`app/page.tsx`

包含以下区块：

1. Hero（主视觉 + 个人定位 + CTA）
2. 关于我
3. 生活中的我
4. 生活照展示（上传到项目根目录的图片）
5. 核心能力
6. 项目经历（3个项目卡片）
7. 学术与成长轨迹（时间线）
8. 联系方式

样式文件：`app/globals.css`

设计方向：

- 深色渐变背景
- NASA 公共深空图片动态背景
- 太空氛围与地球视觉元素
- 玻璃拟态卡片
- 统一间距与圆角
- 响应式布局（桌面/平板/手机）

---

## 3. 本地运行

在项目根目录执行：

```bash
npm install
npm run dev
```

然后访问：

```text
http://localhost:3000
```

---

## 4. 你需要替换的内容（非常重要）

请优先修改 `app/page.tsx` 中以下内容：

1. 页面中的姓名、教育背景、项目、技能都已按你的简历重写
2. 如需继续修改，请优先提供“要新增的真实经历”，不要用猜测内容补充
3. 根目录中的生活照片文件可继续替换为新的照片
4. 联系方式已改为：`1979480683@qq.com`

建议项目描述使用 STAR 思路：

- Situation：场景
- Task：目标
- Action：你做了什么
- Result：结果（尽量量化）

---

## 5. Vercel 部署步骤

### 方式 A：通过 GitHub（推荐）

1. 将本项目推送到 GitHub 仓库
2. 打开 Vercel 并导入该仓库
3. Framework Preset 选择 `Next.js`（通常自动识别）
4. 点击 Deploy
5. 部署完成后得到线上链接

### 方式 B：Vercel CLI

```bash
npm i -g vercel
vercel
```

按提示完成首次配置，后续更新可再次执行 `vercel`。

---

## 6. 常用脚本

```bash
npm run dev      # 本地开发
npm run build    # 生产构建
npm run start    # 启动生产服务
npm run lint     # 代码检查
```

---

## 7. 项目目录说明

```text
.
├─ app/
│  ├─ globals.css      # 全局样式
│  ├─ layout.tsx       # 根布局与 metadata
│  └─ page.tsx         # 首页内容
├─ eslint.config.mjs
├─ .gitignore
├─ next.config.ts
├─ next-env.d.ts
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## 8. 后续可迭代方向

- 增加英文版本（中英文切换）
- 增加项目详情页（案例拆解）
- 对接简历 PDF 下载
- 增加照片故事说明（如果你后续愿意提供更准确的文字）
- 增加博客模块（沉淀技术文章）

---

## 9. 说明

当前版本以“真实、克制、可投递”为目标。

如果你愿意，我下一步可以继续根据你的真实经历，把页面再收得更专业一些。
