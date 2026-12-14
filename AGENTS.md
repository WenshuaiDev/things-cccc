# Things CCCC

- 根目录为 Go + Kratos v3 模块。前端在 `web/`，采用 React、Vite、TypeScript 和 pnpm。运行方式见 [README](README.md)。
- 使用 Docker Compose 开发和验证，配置集中在 `docker/`。在仓库根目录用 `make dev` 启动，`make down` 停止。直接调用 Compose 时使用 `docker compose -f docker/compose.yaml`。
- 接口以 `api/` 下的 Proto 为准。Buf 配置和依赖锁在同一目录，插件版本固定在 `docker/proto.Dockerfile`。先改协议再执行 `make generate`，同步提交两端生成物。
- 仓库根目录的 `gen/go/` 和 `gen/ts/` 由生成器完全管理。手写 Go 服务放在 `internal/`，前端通过 `web/src/api/client.ts` 使用生成的客户端。
- 交付前运行 `make lint`、`make test` 和 `make build`。变更接口时还要核对重复生成结果及页面联调。
- 接口与本地运行环境的问题由仓库维护人统一处理。
