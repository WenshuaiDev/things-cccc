# Things CCCC

Go + Kratos v3 和 React + Vite + TypeScript 的最小可运行工程。Go 模块位于仓库根目录，前端在 `web/` 下使用 pnpm。两端的接口代码从同一份 Protobuf 定义生成，浏览器通过 HTTP 请求 JSON。

## 本地运行

准备好 Docker Desktop（含 Compose）和 Make。Go、Buf、Node.js 及 pnpm 均由容器提供。首次构建需要联网拉取镜像和依赖。

[docker/](docker/) 集中存放 [Compose 配置](docker/compose.yaml)、各服务的 Dockerfile 和构建忽略规则。前端镜像以仓库根目录为构建上下文，同时读取 `web/` 和 `gen/ts/`。以下命令均在仓库根目录执行。

```sh
make dev
```

命令在两个服务就绪后返回。打开 [服务状态页](http://localhost:5173/) 查看服务名和服务器时间。点击“重新请求”可以刷新时间。

| 入口 | 用途 |
| --- | --- |
| [localhost:5173/api/health](http://localhost:5173/api/health) | 浏览器使用的同源地址，由 Vite 转发给 Kratos |
| [localhost:8000/api/health](http://localhost:8000/api/health) | 直接访问 Kratos，便于单独排查后端 |

两个端口仅绑定本机。修改 `web/src/` 下的代码会触发热更新。修改 Go 源码后运行 `docker compose -f docker/compose.yaml restart server` 重新编译并启动。依赖或构建配置变更后重新运行 `make dev`。

## 接口开发

1. 在 [api/health/v1/health.proto](api/health/v1/health.proto) 这样的版本目录中定义消息、服务和 `google.api.http` 路由。
2. 执行 `make generate`。一次性工具容器在 `api/` 中读取 [Buf 配置](api/buf.yaml)、[依赖锁](api/buf.lock) 和 [生成配置](api/buf.gen.yaml)。插件版本固定在 [docker/proto.Dockerfile](docker/proto.Dockerfile)。
3. 在 `internal/service/` 实现生成的服务接口，由 `internal/server/` 注册服务，`cmd/server/` 负责组装和启动。
4. 在 [web/src/api/client.ts](web/src/api/client.ts) 中通过 `@gen/health/v1` 导入并初始化客户端，React 页面直接调用 `healthClient.Check({})`。TypeScript 和 Vite 共用 [web/tsconfig.json](web/tsconfig.json) 中的 `@gen/*` 别名，此处对应 [gen/ts/health/v1/](gen/ts/health/v1/)。

| 生成目录 | 内容 |
| --- | --- |
| `gen/go/` | `protoc-gen-go` 生成消息，`protoc-gen-go-http` 生成 Kratos HTTP 服务接口、路由和客户端 |
| `gen/ts/` | `protoc-gen-typescript-http` 生成 TypeScript 类型与请求客户端 |

**生成时会清空以上两个输出目录。** 手写代码请放在目录外。生成物与 Proto 一同提交，新检出可以直接启动。只有调整 Proto 的外部依赖时，才需要先执行 `docker compose -f docker/compose.yaml run --rm --build proto dep update` 更新锁文件。

## 检查与构建

| 命令 | 作用 |
| --- | --- |
| `make generate` | 从 Proto 同时重新生成 Go、TypeScript 代码 |
| `make lint` | 执行 Buf lint、Go vet 和前端 Oxlint |
| `make test` | 测试 Go 路由与响应，检查前端类型 |
| `make build` | 生成容器对应架构的 Linux 程序 `bin/server` 和前端静态文件 `web/dist/` |
| `docker compose -f docker/compose.yaml logs -f server web` | 查看服务日志 |
| `make down` | 停止并移除开发容器和网络，保留构建缓存 |

## 联调验收

1. 启动后检查页面显示“后端服务运行正常”和 `things-cccc`。服务器返回 RFC 3339 时间，页面按浏览器本地时区显示。
2. 执行 `docker compose -f docker/compose.yaml stop server`，在原页面点击“重新请求”。页面应显示“后端服务连接失败”并清除旧数据。
3. 执行 `docker compose -f docker/compose.yaml up -d --wait server`，再次点击“重新请求”。应恢复正常并显示新的时间。
4. 在干净检出中连续执行两次 `make generate`，每次生成后运行 `git status --short -- gen/`，两次均应无输出。
