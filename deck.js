const FS = `<div class="foot"><span class="tag">Better Vision, Better Life</span><img src="img/logo.png" alt="NOVA VISION 星创视界"></div>`;
const slides = [];

/* ========== 01 封面 ========== */
slides.push(`
<section class="slide cover">
  <div class="left">
    <div class="kicker">四川事业部 · 战略部署会议</div>
    <h1>懂经营，<br>才是真的管理</h1>
    <h2>从「做完事」到「做出结果」<br>——管理者必须建立的六种经营意识</h2>
    <div class="meta">2027 年 1 月</div>
  </div>
  <div class="art" style="position:relative"><div class="photo" style="width:100%;height:520px;box-shadow:0 0 0 1px rgba(255,255,255,.12);">
      <img src="img/photo_01.jpg" alt="">
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,#0F2995 0%,rgba(15,41,149,.55) 30%,rgba(15,41,149,0) 65%)"></div>
    </div></div>
</section>`);

/* ========== 02 现象 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">开场 · 我们看到的</div><h1 class="title">很忙，但月底复盘，说不出好在哪里</h1></div><div class="h-r">现象</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="photo-band"><img src="img/photo_11.jpg" alt=""></div>
    
    <div class="split">
      <div class="note">
        每天开会、协调、审批、检查、汇报、安排任务，一天下来几乎没有空闲。<br><br>
        但月底一复盘，却发现一个尴尬的问题：<br>
        <b>事情做了很多，经营结果却没有明显变好。</b><br><br>
        销售没增长，利润没改善，客户没增加，效率没提升，成本也没有真正降下来。
      </div>
      <div class="art"><img src="img/ill-survey.png" alt=""></div>
    </div>
    <div class="banner teal" style="margin-top:26px">问题不在大家不努力，也不在团队不执行——而在我们一直在「做管理」，却没有真正「做经营」。</div>
  </div>
  ${FS}<div class="pno">02</div>
</section>`);

/* ========== 03 经营是什么 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第一层 · 定义</div><h1 class="title">什么是经营</h1></div><div class="h-r">不是销售、利润、财务</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="split" style="margin-bottom:18px">
      <div class="banner" style="font-size:25px;line-height:1.6;padding:30px 32px">
        在<b>有限资源</b>条件下，通过<b>正确选择</b>和<b>有效行动</b>，持续创造更大的<b>价值结果</b>。
      </div>
      <div class="art xs"><img src="img/ill-target.png" alt=""></div>
    </div>
    <div class="grid g4">
      <div class="card" style="padding:16px 18px;gap:6px"><div class="num">关键词 01</div><h3>有限资源</h3><p>钱有限、人有限、时间有限、客户有限，管理精力更加有限。</p><p style="color:var(--navy-ink);font-weight:700">不是「什么都做」，而是<b>什么最值得做</b>。</p></div>
      <div class="card" style="padding:16px 18px;gap:6px"><div class="num">关键词 02</div><h3>正确选择</h3><p>做哪个市场、抓哪类客户、推哪个产品、资源投在哪里。</p><p style="color:var(--navy-ink);font-weight:700">方向错了，越努力，浪费越大。</p></div>
      <div class="card" style="padding:16px 18px;gap:6px"><div class="num">关键词 03</div><h3>有效行动</h3><p>不是开会、不是喊口号、也不是写方案。</p><p style="color:var(--navy-ink);font-weight:700">是客户、产品、渠道、组织动作。</p></div>
      <div class="card" style="padding:16px 18px;gap:6px"><div class="num">关键词 04</div><h3>价值结果</h3><p>对客户有没有价值？对企业有没有收入、利润？</p><p style="color:var(--navy-ink);font-weight:700">回答不了，只是内部自我循环。</p></div>
    </div>
  </div>
  ${FS}<div class="pno">03</div>
</section>`);

/* ========== 04 会管理不会经营 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第二层 · 诊断</div><h1 class="title">为什么很多管理者「会管理，却不会经营」</h1></div><div class="h-r">任务承接者</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="note" style="margin-bottom:22px">传统管理最容易把管理者训练成一种人：<b>任务承接者</b>。领导交代什么就完成什么，部门有什么事就安排什么，下属有什么问题就解决什么。久而久之，每天都在处理事务，却很少真正思考——</div>
    <div class="sixq">
      <div><em>为什么做</em>这件事情为什么要做？</div>
      <div><em>什么关系</em>它与经营目标有什么关系？</div>
      <div><em>什么价值</em>它创造什么价值？</div>
      <div><em>最重要吗</em>是不是最重要的事情？</div>
      <div><em>有更好吗</em>有没有更好的方法？</div>
      <div><em>划算吗</em>投入产出是否合理？</div>
    </div>
    <div class="banner" style="margin-top:26px">管理者一天的时间，如果都填在「完成」上，就没有一秒钟留给「选择」。</div>
  </div>
  ${FS}<div class="pno">04</div>
</section>`);

/* ========== 05 两种管理（图示版） ========== */
slides.push(`
<section class="slide visual">
  <div class="head"><div class="h-l"><div class="kicker">第二层 · 诊断</div><h1 class="title">同一个岗位，两种人</h1></div><div class="h-r">事务型 / 经营型</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="vsblock">
      <div class="pane paneBad">
        <div class="lbl">事务型管理者</div>
        <div class="txt">“事情我做完了。”</div>
        <div class="txt" style="font-size:22px;font-weight:400;color:#6B7280">管动作 · 报工作量 · 结果靠运气</div>
      </div>
      <div class="pane paneGood">
        <div class="lbl">经营型管理者</div>
        <div class="txt">“这件事产生了什么结果？”</div>
        <div class="txt" style="font-size:22px;font-weight:400;color:#3B4250">盯目标 · 价值 · 客户 · 成本 · 效率 · 增长</div>
      </div>
    </div>
  </div>
  ${FS}<div class="pno">05</div>
</section>`);

/* ========== 06 六种意识总览 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第三层 · 方法</div><h1 class="title">经营思维，就是六种意识</h1></div><div class="h-r">01—06</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="grid g3">
      <div class="card"><div class="num">01</div><h3>目标意识</h3><p>所有工作，都必须指向一个明确结果</p></div>
      <div class="card"><div class="num">02</div><h3>价值意识</h3><p>不是「做了什么」，而是「创造了什么」</p></div>
      <div class="card"><div class="num">03</div><h3>客户意识</h3><p>一切经营，最终都必须回到客户</p></div>
      <div class="card box"><div class="num">04</div><h3>成本意识</h3><p>每一个结果背后，都有资源代价</p></div>
      <div class="card box"><div class="num">05</div><h3>效率意识</h3><p>不是更忙，而是更快地产生结果</p></div>
      <div class="card box"><div class="num">06</div><h3>增长意识</h3><p>不只守住今天，还要创造明天</p></div>
    </div>
    <div class="banner teal" style="margin-top:26px">看起来简单，真正做到并不容易——下面每一种，我们都对照自己的岗位看一遍。</div>
  </div>
  ${FS}<div class="pno">06</div>
</section>`);

/* ========== 07 目标意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 01</div><h1 class="title">目标意识：所有工作，都必须指向一个明确结果</h1></div><div class="h-r">最怕忙而无果</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="note" style="margin-bottom:14px;font-size:18px">大家往往说得清「我要做什么」，却说不清「我要做到什么结果」。</div>
    <div class="split" style="margin-bottom:18px">
    <div style="display:flex;flex-direction:column;gap:12px">
    <div class="vs" style="gap:12px">
      <div class="side bad"><div class="tag">这是动作</div><div class="say">加强客户拜访</div></div>
      <div class="mid">→</div>
      <div class="side good"><div class="tag">这才是结果</div><div class="say">重点客户复购率从 60% 提升到 75%</div></div>
    </div>
    <div class="vs" style="margin-top:14px">
      <div class="side bad"><div class="tag">这是动作</div><div class="say">加强人才培养</div></div>
      <div class="mid">→</div>
      <div class="side good"><div class="tag">这才是结果</div><div class="say">半年培养 3 名能独立承担项目的业务骨干</div></div>
    </div>
    </div>
    <div class="art xs"><img src="img/ill-target.png" alt=""></div>
    </div>
    <div class="note" style="text-align:center;font-size:18px;color:var(--navy-ink);font-weight:700;line-height:1.6">没有结果定义，管理就会滑向过程主义——所以做任何事之前，先问：<b>我们最终到底要什么？</b></div>
  </div>
  ${FS}<div class="pno">07</div>
</section>`);

/* ========== 08 价值意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 02</div><h1 class="title">价值意识：不是「做了什么」，而是「创造了什么」</h1></div><div class="h-r">最危险的一句话</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="banner" style="margin-bottom:18px">「这个事情我们一直都是这么做的。」<span style="font-weight:400;color:#3B4250;font-size:17px">——这句话背后，往往意味着大家已经忘了为什么做。</span></div>
    <div class="split">
      <div class="flow">
        <div class="mini"><b>一份报表</b>填了三年，没有任何决策因为它改变——还有没有必要？</div>
        <div class="mini"><b>一次会议</b>每周两小时，没有决策、责任人和闭环——创造了什么价值？</div>
        <div class="mini"><b>一次拜访</b>只是见个面，没有信息、成交、问题、关系——价值在哪里？</div>
      </div>
      <div class="art"><img src="img/ill-survey.png" alt="" style="transform:scaleX(-1)"></div>
    </div>
    <div class="banner teal" style="margin-top:16px">企业最可怕的成本，很多不是花出去的钱，而是<b>大量低价值动作长期占用组织资源</b>。经营，就是不断把资源从低价值活动转移到高价值活动。</div>
  </div>
  ${FS}<div class="pno">08</div>
</section>`);

/* ========== 09 客户意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 03</div><h1 class="title">客户意识：一切经营，最终都必须回到客户</h1></div><div class="h-r">流程完成 ≠ 工作完成</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="photo-band"><img src="img/photo_05.jpg" alt=""></div>
    
    <div class="note" style="margin-bottom:10px;font-size:18px">企业存在的根本原因，不是内部流程，而是外部客户。比内部很多管理动作更重要的，是这五个问题：</div>
    <div class="sixq" style="margin-bottom:6px">
      <div><em>为什么买</em>客户为什么买你？</div>
      <div><em>为什么续</em>为什么继续买你？</div>
      <div><em>为什么多</em>为什么愿意多买？</div>
      <div><em>为什么换</em>为什么选择别人而不是你？</div>
      <div><em>为什么走</em>原来的客户为什么正在流失？</div>
      <div><em>贡献在哪</em>我们部门对最终客户价值贡献了什么？</div>
    </div>
    <div class="chain" style="margin-top:4px">
      <div class="step"><b>研发</b><span>产品价值</span></div>
      <div class="arw">→</div>
      <div class="step"><b>生产</b><span>质量与交付价值</span></div>
      <div class="arw">→</div>
      <div class="step"><b>供应链</b><span>成本与响应价值</span></div>
      <div class="arw">→</div>
      <div class="step"><b>职能</b><span>人才 · 资源 · 保障</span></div>
      <div class="arw">→</div>
      <div class="step" style="background:var(--soft);border-color:var(--teal)"><b style="color:var(--teal)">客户</b><span>舒适 · 健康 · 持久</span></div>
    </div>
    <div class="note" style="margin-top:16px">一个部门是不是经营型部门，不在于它是不是销售部门，而在于它能不能找到自己对最终客户价值的贡献。</div>
  </div>
  ${FS}<div class="pno">09</div>
</section>`);

/* ========== 10 成本意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 04</div><h1 class="title">成本意识：每一个结果背后，都有资源代价</h1></div><div class="h-r">成本 ≠ 省钱</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="note" style="margin-bottom:14px;font-size:18px">真正的成本意识，不是简单压缩费用，而是<b>用更合理的资源，创造更大的结果</b>。</div>
    <div class="dual">
      <div class="a">
        <h4>有些费用不能省</h4>
        <li>能真正带来增长的渠道投入</li>
        <li>客户开发投入</li>
        <li>核心人才培养投入</li>
      </div>
      <div class="b">
        <h4>有些费用必须省</h4>
        <li>无效会议、重复流程、无价值审批</li>
        <li>低效库存、无效营销</li>
        <li>组织内耗</li>
      </div>
    </div>
    <div class="grid g2" style="margin-top:22px">
      <div class="banner" style="font-size:19px">100 万元费用，带来 500 万元增量——<b>可能很便宜</b></div>
      <div class="banner" style="font-size:19px;border-left-color:#C9CEDA;background:#FBFBFC">10 万元费用，没有产生任何结果——<b>可能反而很贵</b></div>
    </div>
    <div class="note" style="margin-top:18px;color:var(--navy-ink);font-weight:700">经营看的不是「花了多少钱」，而是「这笔投入值不值」。</div>
  </div>
  ${FS}<div class="pno">10</div>
</section>`);

/* ========== 11 效率意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 05</div><h1 class="title">效率意识：不是更忙，而是更快地产生结果</h1></div><div class="h-r">勤奋 ≠ 效率</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="split" style="align-items:center">
      <div class="flow">
        <div class="note" style="font-size:18px;margin-bottom:6px">一个团队加班到晚上十点，不代表效率高。真正的效率，是<b>单位时间、单位资源、单位人员能创造多少有效结果</b>。</div>
        <div class="mini"><b>决策</b>是不是太慢 · 一件小事要走几个环节</div>
        <div class="mini"><b>流程</b>是不是太长 · 哪些步骤只是习惯</div>
        <div class="mini"><b>协同</b>是不是太复杂 · 重复劳动太多</div>
        <div class="mini t"><b>节点</b>是不是常卡住 · 关键节点停在哪</div>
        <div class="mini t"><b>问题</b>暴露得快不快 · 有没有被及时看见</div>
      </div>
      <div class="art mid"><img src="img/ill-speed.png" alt=""></div>
    </div>
    <div class="banner" style="margin-top:14px;padding:14px 22px;font-size:18px">最后拼的不是谁更聪明，而是谁更快发现问题、更快决策、更快行动、更快闭环。<b>时间，本身就是经营资源。</b></div>
  </div>
  ${FS}<div class="pno">11</div>
</section>`);

/* ========== 12 增长意识 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">意识 06</div><h1 class="title">增长意识：经营不能只守住今天，还要创造明天</h1></div><div class="h-r">最容易被忽略</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="split" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="vs">
          <div class="side bad"><div class="tag">只守不攻</div><div class="say" style="font-size:19px">别出问题 · 完成任务 · 控制风险 · 守住预算</div></div>
          <div class="mid">＋</div>
          <div class="side good"><div class="tag">持续追问</div><div class="say" style="font-size:19px">新的增长从哪里来？</div></div>
        </div>
        <div class="grid g2" style="gap:12px">
          <div class="card" style="padding:14px 18px"><h3 style="font-size:18px">新客户 / 老客深挖</h3></div>
          <div class="card box" style="padding:14px 18px"><h3 style="font-size:18px">新产品 / 新场景</h3></div>
        </div>
      </div>
      <div class="art"><img src="img/ill-growth.png" alt="" style="max-height:360px"></div>
    </div>
    <div class="banner teal" style="margin-top:18px;text-align:center;font-size:22px">保存量，做增量。<b>没有存量，企业活不稳；没有增量，企业走不远。</b></div>
  </div>
  ${FS}<div class="pno">12</div>
</section>`);

/* ========== 13 每天六问 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第四层 · 落地</div><h1 class="title">经营型管理者，每天其实都在做六个判断</h1></div><div class="h-r">每天六问</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="sixq" style="gap:4px 40px">
      <div style="padding:18px 0"><em>目标</em>我们现在最重要的结果是什么？</div>
      <div style="padding:18px 0"><em>价值</em>哪些事情真正创造价值？</div>
      <div style="padding:18px 0"><em>客户</em>客户真正关心什么？</div>
      <div style="padding:18px 0"><em>成本</em>资源投入是否值得？</div>
      <div style="padding:18px 0"><em>效率</em>有没有更快、更简单、更有效的方法？</div>
      <div style="padding:18px 0"><em>增长</em>下一步新的增长机会在哪里？</div>
    </div>
    <div class="banner" style="margin-top:20px">长期用这六个问题审视自己的工作，管理行为会自然发生变化：<b>会议变少、关键问题变清楚、部门墙松动、资源聚焦、低价值动作减少、团队对结果敏感。</b></div>
  </div>
  ${FS}<div class="pno">13</div>
</section>`);

/* ========== 14 经营 运营 管理 ========== */
slides.push(`
<section class="slide divider">
    <h1>经营、运营、管理<br>不是一回事</h1>
  <p>经营定生死，运营定效率，管理定稳定。<br>先分清我们再干哪一层。</p>
  <div class="art"><img src="img/wave-web.png" alt="" style="max-height:380px"></div>
</section>`);
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第五层 · 分工</div><h1 class="title">经营、运营、管理，不是一回事</h1></div><div class="h-r">三层各管一件事</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="side-col">
      <div class="left">
        <div class="layer">
          <div class="row hot"><div class="k">经营</div><div class="d">做对的事——客户是谁、产品解决什么痛点、利润从哪里来</div><div class="t">定生死 · 方向</div></div>
          <div class="row"><div class="k">运营</div><div class="d">把事做对且重复做——流程优化、标准化、成本控制</div><div class="t">定效率 · 复制</div></div>
          <div class="row"><div class="k">管理</div><div class="d">让人把事做对——选人用人、激励赋能、考核纠偏</div><div class="t">定稳定 · 人</div></div>
        </div>
        <div class="grid g3" style="margin-top:12px;gap:10px">
          <div class="card" style="padding:10px 12px"><p style="font-size:13.5px;line-height:1.55">经营是老板的核心职责。<b>管理可以外包，经营不能外包</b>；方向不对，越努力越危险。</p></div>
          <div class="card" style="padding:12px 14px"><p style="font-size:13.5px;line-height:1.55">没有运营加持，经营的成功只是<b>一次性的</b>；运营把能人经验变成可复制的 SOP。</p></div>
          <div class="card" style="padding:12px 14px"><p style="font-size:13.5px;line-height:1.55">通过别人拿结果，核心永远是<b>人的问题</b>：谁来做、愿不愿做、是否在正确轨道上。</p></div>
        </div>
      </div>
      <div class="right"><img src="img/photo_09.jpg" alt=""></div>
    </div>
  </div>
  ${FS}<div class="pno">14</div>
</section>`);

/* ========== 15 优先级与比喻 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第五层 · 分工</div><h1 class="title">优先级：经营 ＞ 运营 ＞ 管理，但缺一不可</h1></div><div class="h-r">一台车</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="photo-band"><img src="img/photo_12.jpg" alt=""></div>
    
    <div class="grid g3" style="align-items:end">
      <div class="card" style="border-top-color:var(--navy-ink);min-height:300px;justify-content:flex-start">
        <div class="num">发动机</div><h3>经营 · 动力源</h3>
        <p>决定公司往哪里走、能走多远。</p>
        <p style="margin-top:auto;color:var(--navy-ink);font-weight:700">发动机不转，<br>变速箱和方向盘再好也没用。</p>
      </div>
      <div class="card" style="border-top-color:var(--teal);min-height:250px;justify-content:flex-start">
        <div class="num">变速箱</div><h3>运营 · 效率</h3>
        <p>把动力转成稳定、可重复的产出。</p>
      </div>
      <div class="card" style="min-height:220px;justify-content:flex-start">
        <div class="num">方向盘</div><h3>管理 · 稳定</h3>
        <p>别跑偏，别掉队，方向始终在正确轨道上。</p>
      </div>
    </div>
    <div class="banner teal" style="margin-top:26px;text-align:center;font-size:23px">经营定生死，运营定效率，管理定稳定。</div>
  </div>
  ${FS}<div class="pno">15</div>
</section>`);

/* ========== 16 管理升级 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">第六层 · 转型</div><h1 class="title">管理的最高级，不是把人管住，而是把资源经营好</h1></div><div class="h-r">六个转身</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="photo-band"><img src="img/photo_02.jpg" alt=""></div>
    
    <div class="up">
      <div class="from">从管人</div><div class="arw">→</div><div class="to">走向经营人才</div>
      <div class="from">从管事</div><div class="arw">→</div><div class="to">走向经营结果</div>
      <div class="from">从管流程</div><div class="arw">→</div><div class="to">走向经营效率</div>
      <div class="from">从管费用</div><div class="arw">→</div><div class="to">走向经营投入产出</div>
      <div class="from">从完成任务</div><div class="arw">→</div><div class="to">走向创造价值</div>
      <div class="from">从守住现状</div><div class="arw">→</div><div class="to">走向寻找增长</div>
    </div>
    <div class="banner" style="margin-top:26px">企业真正需要的，不是一群只会上传下达的管理干部，而是一批能够：<b>看目标、懂客户、算投入、抓效率、创价值、找增长</b>的经营型管理者。</div>
  </div>
  ${FS}<div class="pno">16</div>
</section>`);

/* ========== 17 送到的一句话 ========== */
slides.push(`
<section class="slide">
  <div class="head"><div class="h-l"><div class="kicker">收尾</div><h1 class="title">每做一个决策，都可以问自己五个问题</h1></div><div class="h-r">带走这一页</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="photo-band"><img src="img/photo_03.jpg" alt=""></div>
    
    <div class="flow" style="gap:12px">
      <div class="mini" style="padding:16px 22px;font-size:20px"><b style="font-size:15px;letter-spacing:.1em;color:#00897B">问题一</b>这件事与结果有什么关系？</div>
      <div class="mini" style="padding:16px 22px;font-size:20px"><b style="font-size:15px;letter-spacing:.1em;color:#00897B">问题二</b>它为客户创造了什么价值？</div>
      <div class="mini t" style="padding:16px 22px;font-size:20px"><b style="font-size:15px;letter-spacing:.1em">问题三</b>投入是否值得？</div>
      <div class="mini t" style="padding:16px 22px;font-size:20px"><b style="font-size:15px;letter-spacing:.1em">问题四</b>有没有更高效的方法？</div>
      <div class="mini" style="padding:16px 22px;font-size:20px;border-color:#00897B"><b style="font-size:15px;letter-spacing:.1em;color:#00897B">问题五</b>它是在消耗今天，还是在创造明天？</div>
    </div>
    <div class="note" style="margin-top:26px;text-align:center;font-size:20px;color:var(--navy-ink);font-weight:700;line-height:1.7">当习惯这样思考，身份就已经变了——不再只是「管事情的人」，<br>而是在真正经营：资源、客户、人才、机会和未来。</div>
  </div>
  ${FS}<div class="pno">17</div>
</section>`);

/* ========== 18 结语 ========== */
slides.push(`
<section class="slide cover" style="background-size:cover;background-position:center">
  <img src="img/photo_end.jpg" alt="" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:170px;object-fit:cover;object-position:center 45%;opacity:.5">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,#0F2995 30%,rgba(15,41,149,.55) 62%,rgba(15,41,149,.2) 100%)"></div>
  <div class="left">
    <div class="kicker">懂经营，才是真的管理</div>
    <h1 style="font-size:44px;line-height:1.35">管理不是让组织<br>变得更加复杂，<br>而是用更少的浪费、<br>更高的效率、<br>更准确的选择，<br>持续创造更大的价值。</h1>
  </div>
</section>`);

/* ========== 渲染 ========== */
const deck = document.getElementById('deck');
deck.innerHTML = slides.join('');
const list = deck.querySelectorAll('.slide');
list.forEach((s, i) => { if (i > 0 && i < list.length - 1) { if (!s.querySelector('.pno')) { } } });

let cur = 0;
function show(i){
  cur = Math.max(0, Math.min(list.length - 1, i));
  list.forEach((s, k) => s.classList.toggle('on', k === cur));
  document.getElementById('idx').textContent = (cur + 1) + ' / ' + list.length;
  if (typeof autoFit === 'function') autoFit();
  if (location.hash !== '#' + (cur + 1)) history.replaceState(null, '', '#' + (cur + 1));
}
function fit(){
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720) * 0.94;
  const rotate = window.innerHeight > window.innerWidth ? '<div id="hint">横屏观看效果更好 · 左右滑动翻页</div>' : '';
  deck.style.transform = 'scale(' + s + ')';
  let h=document.getElementById('hint');
  const portrait=window.innerHeight>window.innerWidth;
  if(portrait&&!h){h=document.createElement('div');h.id='hint';h.textContent='横屏观看效果更好 · 左右滑动翻页';document.body.appendChild(h);}
  if(!portrait&&h)h.remove();
}
window.addEventListener('resize', fit);
window.addEventListener('load', autoFit);
setTimeout(autoFit, 300);
document.addEventListener('keydown', e => {
  if (['ArrowRight','PageDown','ArrowDown',' '].includes(e.key)) { e.preventDefault(); show(cur + 1); }
  if (['ArrowLeft','PageUp','ArrowUp'].includes(e.key)) { e.preventDefault(); show(cur - 1); }
  if (e.key === 'Home') show(0);
  if (e.key === 'End') show(list.length - 1);
  if (e.key === 'f' || e.key === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
});
document.getElementById('next').onclick = () => show(cur + 1);
document.getElementById('prev').onclick = () => show(cur - 1);
document.getElementById('print').onclick = () => window.print();
let tx = 0;
deck.addEventListener('touchstart', e => tx = e.changedTouches[0].clientX);
deck.addEventListener('touchend', e => {
  const d = e.changedTouches[0].clientX - tx;
  if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1));
});
function autoFit(){
  const k = deck.getBoundingClientRect().width / 1280 || 1;
  list.forEach(s => {
    const b = s.querySelector('.body');
    if (!b) return;
    b.style.transform = 'none';
    const avail = b.clientHeight - 6;
    const need = [...b.children].reduce((a, e) => a + e.getBoundingClientRect().height, 0) / k;
    const gap = (b.children.length - 1) * parseFloat(getComputedStyle(b).rowGap || 0);
    const total = need + gap;
    if (total > avail) b.style.transform = 'scale(' + Math.max(.7, avail / total).toFixed(4) + ')';
  });
}
fit();
const start = parseInt(location.hash.replace('#',''), 10);
show(isNaN(start) ? 0 : start - 1);
autoFit();
