import { useEffect, useState } from 'react'
import { healthClient } from './api/client'

type Health =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'ready'; service: string; time: string }

const messages = {
  loading: '正在连接后端服务',
  error: '后端服务连接失败',
  ready: '后端服务运行正常',
}

async function checkHealth(): Promise<Health> {
  try {
    const { status, service, time } = await healthClient.Check({})
    if (status !== 'ok' || !service?.trim() || !time || Number.isNaN(Date.parse(time))) {
      return { kind: 'error' }
    }
    return { kind: 'ready', service, time }
  } catch {
    return { kind: 'error' }
  }
}

function Bridge() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 160" fill="none" stroke="currentColor">
      <path opacity=".18" d="M0 134l56-25 21 6 67-24 23 9 55-12 53 16 56-15 49 8 73-29 67 13" />
      <path opacity=".45" d="M15 141h100m15 9h77m-33-13h44m12 6h112m-26 9h58m-17-17h61m-17 9h106" />
      <path d="M0 134 520 105M0 137 520 110" />
      <path opacity=".7" d="M150 126l102-61 78 51m-155 8 77-52 60 45m-110 6 50-44 43 39m-66 3 23-35 25 33
        M336 115l95-91 89 81m-167 9 78-81 71 73m-130 7 59-71 53 65m-93 5 40-61 35 57m-57 3 22-51 17 49" />
      <path strokeWidth="3" d="M252 59v75m179-118v117M113 131v9m251-23v12m129-17v14" />
    </svg>
  )
}

export default function App() {
  const [health, setHealth] = useState<Health>({ kind: 'loading' })
  const loading = health.kind === 'loading'

  useEffect(() => {
    if (loading) void checkHealth().then(setHealth)
  }, [loading])

  return (
    <main>
      <header>
        <h1>Things <span>CCCC</span></h1>
        <Bridge />
      </header>
      <section aria-label="服务状态">
        <h2 className={health.kind}>
          <span role="status">{messages[health.kind]}</span>
        </h2>
        <dl>
          <div>
            <dt>服务名称</dt>
            <dd>{health.kind === 'ready' ? health.service : '—'}</dd>
          </div>
          <div>
            <dt>服务器时间</dt>
            <dd>
              {health.kind === 'ready' ? (
                <time dateTime={health.time} title={health.time}>
                  {new Date(health.time).toLocaleString('zh-CN', { hour12: false })}
                </time>
              ) : '—'}
            </dd>
          </div>
        </dl>
        <button type="button" disabled={loading} onClick={() => setHealth({ kind: 'loading' })}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 11a8 8 0 1 0-2 6.3M20 5v6h-6" />
          </svg>
          {loading ? '请求中' : '重新请求'}
        </button>
      </section>
    </main>
  )
}
