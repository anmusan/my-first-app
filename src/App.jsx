import { useState } from 'react'
import './App.css'

function App() {
  const [novelText, setNovelText] = useState('')
  const [ifPoint, setIfPoint] = useState('')
  const [mood, setMood] = useState('保持原氛围')
  const [length, setLength] = useState('中篇')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  function handleGenerate() {
    if (!novelText.trim()) {
      alert('请先粘贴一段小说内容')
      return
    }

    if (!ifPoint.trim()) {
      alert('请填写 IF 分歧点，例如：如果女主没有离开男主，会发生什么？')
      return
    }

    const fakeResult = `【原片段摘要】

这段小说片段围绕人物之间的情绪拉扯、关键选择和未说出口的矛盾展开。故事中存在明显的转折点，人物的行为受到过去经历、当前压力和内心犹豫的共同影响。

【人物关系】

- 主角 A：处于情绪冲突中心的人物，内心有强烈但尚未完全表达的愿望。
- 主角 B：与主角 A 存在重要关系，可能是陪伴者、对立者或错过的对象。
- 周围人物/环境：推动事件变化，也放大了主角之间的矛盾。

【情绪与叙事特征】

当前片段的整体氛围偏向「${mood}」。叙事节奏适合从细节描写切入，通过环境、动作和沉默来表现人物心理，而不是直接把情绪说出来。

【IF 分歧点】

你设定的分歧点是：

${ifPoint}

这个选择会让原本的剧情从“既定走向”分叉，人物不再按照原来的方式回避或错过，而是被迫面对新的关系变化、情绪压力和后续代价。

【原创 IF 线正文】

雨声落在窗沿上，一下一下，像有人在黑暗里轻轻敲门。

主角 A 原本已经做好了离开的准备。手指搭在门把上时，那一点冰冷顺着掌心蔓延开来，让人忽然想起许多被刻意忽略的瞬间。那些没有说出口的话，那些被误解的眼神，还有那些明明可以停下却偏偏继续往前走的夜晚，全都在这一刻涌了回来。

如果按照原来的故事，门会被推开，脚步声会消失在走廊尽头。可是这一次，主角 A 没有离开。

房间里安静得过分。

主角 B 抬起头时，眼里先是错愕，随后是一种近乎不敢相信的迟疑。两个人之间隔着不远的距离，却像隔着一整段无法重来的过去。

“你为什么还在这里？”主角 B 问。

主角 A 没有立刻回答。窗外的风吹动帘角，灯光在墙面上轻轻晃了一下。那一瞬间，所有伪装出来的平静都显得脆弱。

“因为我突然发现，”主角 A 低声说，“如果这次我也走了，我们可能就真的不会再有以后了。”

这句话落下后，空气像被什么东西轻轻割开。

主角 B 的表情变了。不是立刻释然，也不是彻底原谅，而是一种更复杂的情绪。像长久压在心底的东西终于有了裂缝，疼痛、委屈、愤怒和期待同时从里面透出来。

“你现在才知道？”主角 B 的声音很轻，却比责问更重。

主角 A 垂下眼。

这不是一句能够轻易回答的话。

过去发生过的事不会因为一次停留就消失。曾经造成的伤害也不会因为一句“我不走了”就变得可以忽略。但故事的方向，确实从这一刻开始改变。

他们没有拥抱，也没有立刻和解。

他们只是坐了下来。

一张桌子，两杯已经冷掉的水，还有窗外停不下来的雨。主角 A 第一次没有急着解释，主角 B 也第一次没有转身离开。他们开始把那些被误会覆盖的细节一点点翻出来，把那些曾经只在心里重复过无数次的话，说给对方听。

夜很长。

但这一次，长夜不再只意味着分别。

它也意味着，有些故事终于有机会从另一个地方重新开始。

【后续发展方向】

1. 两人暂时达成和解，但过去的误会仍然会在后续事件中反复影响他们。
2. 主角 A 的停留改变了关键事件，导致原本不会出现的敌人、秘密或危机提前浮出水面。
3. 主角 B 表面接受了这次改变，但内心仍保留防备，后续剧情可以围绕“重新建立信任”展开。

【创作提示】

这个 IF 分支适合继续写成一个偏「${mood}」的${length}故事。重点可以放在人物心理变化、关系修复成本，以及“选择留下之后必须承担的后果”。`

    setResult(fakeResult)
    setCopied(false)
  }

  async function handleCopy() {
    if (!result) return

    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      alert('复制失败，请手动复制结果')
    }
  }

  function handleClear() {
    setNovelText('')
    setIfPoint('')
    setMood('保持原氛围')
    setLength('中篇')
    setResult('')
    setCopied(false)
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="badge">AI Novel Tool</div>
        <h1>StoryFork</h1>
        <p>
          粘贴一段小说，设定一个分歧点，生成原创 IF 线剧情。
        </p>
      </header>

      <main className="container">
        <section className="panel input-panel">
          <div className="panel-header">
            <h2>输入小说片段</h2>
            <span>{novelText.length} 字</span>
          </div>

          <label>
            小说内容
            <textarea
              value={novelText}
              onChange={(event) => setNovelText(event.target.value)}
              placeholder="请粘贴一段小说内容，建议 500-3000 字。第一版不会真的调用 AI，只会生成演示结果。"
            />
          </label>

          <label>
            IF 分歧点
            <input
              value={ifPoint}
              onChange={(event) => setIfPoint(event.target.value)}
              placeholder="例如：如果女主没有离开男主，会发生什么？"
            />
          </label>

          <div className="form-row">
            <label>
              氛围方向
              <select
                value={mood}
                onChange={(event) => setMood(event.target.value)}
              >
                <option>保持原氛围</option>
                <option>更黑暗</option>
                <option>更治愈</option>
                <option>更悬疑</option>
                <option>更热血</option>
                <option>更浪漫</option>
              </select>
            </label>

            <label>
              输出长度
              <select
                value={length}
                onChange={(event) => setLength(event.target.value)}
              >
                <option>短篇</option>
                <option>中篇</option>
                <option>长篇</option>
              </select>
            </label>
          </div>

          <div className="actions">
            <button className="primary-button" onClick={handleGenerate}>
              生成原创 IF 线
            </button>
            <button className="secondary-button" onClick={handleClear}>
              清空
            </button>
          </div>

          <p className="notice">
            请确保你有权使用输入文本。本工具用于创作灵感和学习用途，生成内容应为原创 IF 分支，不应用于复制或替代原作品。
          </p>
        </section>

        <section className="panel output-panel">
          <div className="panel-header">
            <h2>生成结果</h2>
            {result && (
              <button className="copy-button" onClick={handleCopy}>
                {copied ? '已复制' : '复制结果'}
              </button>
            )}
          </div>

          {result ? (
            <pre className="result-box">{result}</pre>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <h3>等待生成</h3>
              <p>
                在左侧输入小说片段和 IF 分歧点，然后点击生成。
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App