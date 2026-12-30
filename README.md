# 贺智贤 — 个人主页（GitHub Pages 静态版）

简洁清晰、多视图分页切换的个人主页，已完整整合华东理工大学本硕教育背景、舍弗勒实习经历、PR-Sentinel 与 砺安 LianSec 深度工程拆解、本科知识图谱/数模实践与竞赛荣誉。

## 页面结构（5 大独立视图切换）

1. **概览与教育（默认首屏）**：个人名片、档案快照、华东理工大学本硕教育背景与代表项目速览入口。
2. **核心项目**：PR-Sentinel 与 砺安 LianSec（支持「架构/评测」「难点与权衡」「模块规格」三页签切换及截图灯箱放大）+ 本科知识图谱/美赛项目。
3. **实习与荣誉**：舍弗勒车间 AGV 路径规划实习 + 美赛二等奖/商创杯/银商杯/优秀奖学金。
4. **技术栈**：4 组工程与建模能力矩阵 + 英语 CET-6 等说明。
5. **联系我**：邮箱一键复制、GitHub、微信弹窗与 PDF 简历下载/在线预览。

---

## 后续维护

- **替换正式 PDF 简历（零改代码）**：当前 `assets/resume.pdf` 已基于 `resume/index.html` 自动生成真实中文 PDF；以后制作新版简历时直接覆盖 `assets/resume.pdf` 并 `git push` 即可。
- **线上地址**：`https://hezia1.github.io/`（网页简历：`https://hezia1.github.io/resume/`）。

---

## 3 分钟免费部署到 `hezia1.github.io`

```powershell
cd d:\project\antigravity_project\personal-homepage
git init
git branch -M main
git add .
git commit -m "feat: initialize personal homepage"
git remote add origin https://github.com/hezia1/hezia1.github.io.git
git push -u origin main
```

随后在 GitHub 仓库进入 **Settings → Pages**，Source 选择 `Deploy from a branch`，Branch 选择 `main` 与 `/ (root)`，点击 **Save** 即可通过 `https://hezia1.github.io/` 访问。
