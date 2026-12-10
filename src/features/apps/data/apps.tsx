import { BellRing, Database, MessagesSquare, Send } from 'lucide-react'

export const apps = [
  {
    name: '企业微信',
    logo: <MessagesSquare />,
    connected: false,
    desc: '连接企业微信，实现企业内部消息通知与协同办公。',
  },
  {
    name: '飞书',
    logo: <Send />,
    connected: false,
    desc: '连接飞书，同步消息、表格及多维表格等业务数据。',
  },
  {
    name: '钉钉',
    logo: <BellRing />,
    connected: false,
    desc: '连接钉钉，实现工作通知、机器人消息与业务协同。',
  },
  {
    name: '数据库',
    logo: <Database />,
    connected: false,
    desc: '连接业务数据库，统一读取、同步和管理数据。',
  },
]
