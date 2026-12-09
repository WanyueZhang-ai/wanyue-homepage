# SWITCH MCQ 标注台

展示 BAAI-Agents/SWITCH 的 1,500 条公开 MCQ。JSONL 和媒体由网站服务端从 Hugging Face 官方数据集代理读取；评分和备注保存在 Sites D1 数据库。网站由 Codex Sites 托管，公开的 GitHub 仓库保存源码。

- 大类：原始字段 task_family；子类：原始字段 target_form。
- 任何拿到网站链接的人都可以匿名查看记录、评分和备注；网站所有者及指定邮箱用户通过 ChatGPT 登录后可以修改。服务端核对 ChatGPT 注入的用户 ID 和邮箱，不能只靠页面隐藏输入框。
- 评分范围 0–100，支持小数；备注最多 2,000 字。修改在分数变更或备注失焦时自动保存。
- 筛选统计基于当前筛选结果；导出 CSV 包含全部记录的评分和备注。
- 并发编辑采用最后写入生效。

构建：`bash scripts/build.sh`；验证：`node scripts/validate-artifact.mjs`。数据库迁移位于 `drizzle/0000_reviews.sql`。部署时在 Sites 设置 `EDITOR_USER_ID` 为所有者的 ChatGPT Site 用户 ID、`EDITOR_EMAILS` 为额外获授权编辑者邮箱（多个用逗号分隔），均标记为 secret；不要把值提交到 GitHub。
