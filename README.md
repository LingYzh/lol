# Vuetify (Default)

这是 Vuetify 的官方脚手架工具，旨在帮助您快速开始构建新的 Vuetify 应用程序。它提供了一个包含所有必要配置和标准目录结构的基础模板，使您无需从头开始搭建项目即可直接投入开发。
## ❗️ 重要链接

- 📄 [文档](https://vuetifyjs.com/)
- 🚨 [Issues](https://issues.vuetifyjs.com/)
- 🏬 [商店](https://store.vuetifyjs.com/)
- 🎮 [在线演示](https://play.vuetifyjs.com/)
- 💬 [Discord](https://community.vuetifyjs.com)

## 💿 安装

使用您偏好的包管理器设置项目。通过以下对应命令安装依赖：

| 包管理器                                                | 命令        |
|---------------------------------------------------------------|----------------|
| [yarn](https://yarnpkg.com/getting-started)                   | `yarn install` |
| [npm](https://docs.npmjs.com/cli/v7/commands/npm-install)     | `npm install`  |
| [pnpm](https://pnpm.io/installation)                          | `pnpm install` |
| [bun](https://bun.sh/#getting-started)                        | `bun install`  |

安装完成后，您的环境已准备好进行 Vuetify 开发。

## ✨ 特性

- 🖼️  **优化的前端技术栈**：利用最新的 Vue 3 和 Vuetify 3，提供现代化的响应式 UI 开发体验。 [Vue 3](https://v3.vuejs.org/) | [Vuetify 3](https://vuetifyjs.com/en/)
- 🗃️ **状态管理**：集成 [Pinia](https://pinia.vuejs.org/)，Vue 的直观模块化状态管理解决方案。
- 🚦  **路由与布局**：使用 Vue Router 实现单页应用导航，以及 vite-plugin-vue-layouts 组织 Vue 文件布局。[Vue Router](https://router.vuejs.org/) | [vite-plugin-vue-layouts](https://github.com/JohnCampionJr/vite-plugin-vue-layouts)
- ⚡  **新一代构建工具**：基于 Vite，享受快速的冷启动和即时热模块替换（HMR）。 [Vite](https://vitejs.dev/)
- 🧩 **自动化组件导入**:通过 unplugin-vue-components 简化工作流，使用时自动导入组件。 [unplugin-vue-components](https://github.com/antfu/unplugin-vue-components)

这些特性旨在为从搭建到部署的全流程提供无缝开发体验，确保您的 Vuetify 应用既强大又可维护。

## 💡 使用指南

本节介绍如何启动开发服务器并构建生产环境项目。

### 启动开发服务器

运行以下命令启动支持热重载的开发服务器，服务器将运行于 [http://localhost:3000](http://localhost:3000):

```bash
yarn dev
```

（对应 npm、pnpm 和 bun 使用各自的命令。）

> 添加 NODE_OPTIONS='--no-warnings' 可抑制 Vuetify 导入映射时产生的 JSON 警告。若使用 Node [v21.3.0](https://nodejs.org/en/blog/release/v21.3.0) 或更高版本，可改为 NODE_OPTIONS='--disable-warning=5401' 。若不介意警告，可从 package.json 的 dev 脚本中移除此配置。

### 构建生产环境

构建生产环境项目使用以下命令：

```bash
yarn build
```

（对应 npm、pnpm 和 bun 使用各自的命令。）

构建完成后，您的应用将准备好部署到生产环境。

## 💪 支持 Vuetify 开发

本项目基于 [Vuetify](https://vuetifyjs.com/en/)构建，这是一个包含丰富 Vue 组件的 UI 库。Vuetify 是 MIT 许可的开源项目，得益于 [赞助者与支持者](https://vuetifyjs.com/introduction/sponsors-and-backers/)的慷慨贡献。若您有意支持本项目，请考虑：

- [申请企业支持](https://support.vuetifyjs.com/)
- [在 GitHub 赞助 John](https://github.com/users/johnleider/sponsorship)
- [在 GitHub 赞助 Kael](https://github.com/users/kaelwd/sponsorship)
- [在 Open Collective 支持团队](https://opencollective.com/vuetify)
- [在 Patreon 成为赞助者](https://www.patreon.com/vuetify)
- [在 Tidelift 订阅支持](https://tidelift.com/subscription/npm/vuetify)
- [通过 PayPal 一次性捐赠](https://paypal.me/vuetify)

## 📑 许可证
[MIT](http://opensource.org/licenses/MIT)

Copyright (c) 2016-present Vuetify, LLC
