# Router

## 路由文件夹结构
路由路径结构：

    src/pages/ 
        ├── index.vue
        ├── about.vue
        └── users/
            ├── index.vue
            └── [id].vue

这将生成以下路由：

`/`： -> 渲染 `index.vue` 组件 

`/about` ： -> 渲染 `about.vue` 组件

`/users` ： -> 渲染 `users/index.vue` 组件

`/users/:id` ： -> 渲染 `users/[id].vue` 组件。`id` 变为路由参数。


## 索引路由

任何 `index.vue` 文件都会生成一个空路径（类似于 `index.html` 文件）：

`src/pages/index.vue` ：生成一个 `/` 路由

`src/pages/users/index.vue` ： 生成一个 `/users` 路由


## 嵌套路由

嵌套路由是通过在同名文件夹旁边定义一个 `.vue` 文件来自动定义的。如果你同时创建了 `src/pages/users/index.vue` 和 `src/pages/users.vue` 组件，则 `src/pages/users/index.vue` 将在 `src/pages/users.vue` 的 `<RouterView>` 中呈现。

换句话说，给定此文件夹结构：

    src/pages/
        ├── users/
        │   └── index.vue
        └── users.vue

你会得到这个 `routes` 数组：
```js
const routes = [
    {
        path: '/users',
        component: () => import('src/pages/users.vue'),
        children: [
            { path: '', component: () => import('src/pages/users/index.vue') },
        ],
    },
]
```
省略 `src/pages/users.vue` 组件将生成以下路由：
```js
const routes = [
    {
        path: '/users',
        //请注意这里没有组件
        children: [
            { path: '', component: () => import('src/pages/users/index.vue') },
        ],
    },
]
```
请注意，文件夹和文件的名称 `users/` 可以是任何有效的命名，例如 `my-[id]-param/`。

## 没有嵌套布局的嵌套路由

有时，您可能希望以斜杠的形式向 URL 添加嵌套，但不希望它影响您的 UI 层次结构。请考虑以下文件夹结构：

    src/pages/
        ├── users/
        │   ├── [id].vue
        │   └── index.vue
        └── users.vue

如果你想添加新的路由 `/users/create`，你可以添加一个新文件 `src/pages/users/create.vue`，但这会将 `create.vue` 组件嵌套在 `users.vue` 组件中。为避免这种情况，你可以创建一个文件 `src/pages/users.create.vue`。在生成路由时，`.` 将变为 `/`：

```js
const routes = [
    {
        path: '/users',
        component: () => import('src/pages/users.vue'),
        children: [
            { path: '', component: () => import('src/pages/users/index.vue') },
            { path: ':id', component: () => import('src/pages/users/[id].vue') },
        ],
    },
    {
        path: '/users/create',
        component: () => import('src/pages/users.create.vue'),
    },
]
```
## 动态路由

你可以通过将参数名称用括号括起来来添加路由参数，例如 `src/pages/users/[id].vue` 将创建一个路径如下的路由：`/users/:id`。

你可以通过用一对额外的括号将参数名称包裹起来来创建可选参数，例如 `src/pages/users/[[id]].vue` 将创建一个路径如下的路由：`/users/:id?`。

你可以通过在右括号后添加加号（+）来创建可重复的参数，例如 `src/pages/articles/[slugs]+.vue` 将创建一个路径如下的路由：`/articles/:slugs+`。

你可以将两者结合起来创建可选的可重复参数，例如 `src/pages/articles/[[slugs]]+.vue` 将创建一个路径如下的路由：`/articles/:slugs*`。



完整文档请参考官方 [unplugin-vue-router](https://github.com/posva/unplugin-vue-router) 仓库。