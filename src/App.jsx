import { useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('你好，AI Club！')

  return (
    <>
      <h1>{message}</h1>

      <div className="card">
        <button onClick={() => setMessage('我已经成功启动 React 项目了！')}>
          点我试试
        </button>
      </div>

      <p className="read-the-docs">
        这是我的第一个 Vite + React 应用
      </p>
    </>
  )
}

export default App