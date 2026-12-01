(() => {
  'use strict'
  const topics = [
    ['algorithm','算法','binary','#90b6e0','ALGORITHM'],
    ['java','Java','braces','#bc9de1','THREAD'],
    ['database','数据库','database','#80c7b4','STORAGE'],
    ['cache','缓存','layers','#ddb07e','CACHE'],
    ['netty','Netty 网络编程','network','#83b6d7','NETWORK'],
    ['mq','消息队列','messages-square','#d4a18d','QUEUE'],
    ['spring','Spring 全家桶','leaf','#a5bf87','SPRING'],
    ['agent','大模型 Agent','orbit','#baa6df','AGENT'],
    ['poetry','诗词收藏','feather','#d3a3b3','POETRY'],
    ['life','人生感悟','coffee','#c5b89b','ESSAY']
  ]
  const topic = Object.fromEntries(topics.map(([id,name,icon,color,label]) => [id,{id,name,icon,color,label}]))
  const posts = (window.blogPosts || []).slice().sort((a,b) => b.date.localeCompare(a.date))
  const feature = posts.find(p => p.slug === 'agent-loop') || posts[0]
  const main = document.getElementById('main')
  const dialog = document.getElementById('search-dialog')
  const searchInput = document.getElementById('search-input')
  const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const icon = (name,cls='') => '<svg class="icon '+cls+'" aria-hidden="true"><use href="#i-'+name+'"/></svg>'
  const postUrl = p => '#/post/'+encodeURIComponent(p.slug)
  const date = p => safe(p.date).replace(/-/g,'.')
  const tag = c => '<span class="tag" style="--tone:'+c.color+'">'+safe(c.name)+'</span>'
  const meta = p => '<div class="post-meta"><span>'+icon('calendar-days')+'<time datetime="'+safe(p.date)+'">'+date(p)+'</time></span><i></i><span>'+icon('clock-3')+safe(p.minutes)+' 分钟阅读</span></div>'
  const heading = (cn,en) => '<h2 class="section-title">'+cn+'<span>'+en+'</span></h2>'
  const back = '<a class="back" href="#/">'+icon('arrow-left')+'返回首页</a>'
  let shown = 5
  function postCard(p) {
    const c = topic[p.category]
    return '<a class="post-card" href="'+postUrl(p)+'"><canvas class="thumb" data-art="'+c.id+'" aria-hidden="true"></canvas><div class="post-copy">'+tag(c)+'<h3>'+safe(p.title)+'</h3><p>'+safe(p.summary)+'</p>'+meta(p)+'</div>'+icon('arrow-up-right','card-arrow')+'</a>'
  }
  function sidebar(active) {
    return '<aside class="sidebar"><div class="side-head">'+icon('layout-grid')+'<h2>栏目导航</h2><span>TOPICS</span></div><nav class="topic-list" aria-label="文章栏目">'+topics.map(([id,name,symbol,color])=>
      '<a href="#/topic/'+id+'" class="topic-link'+(active===id?' selected':'')+'"><span class="topic-icon" style="--tone:'+color+'">'+icon(symbol)+'</span><span>'+safe(name)+'</span><span class="count">'+String(posts.filter(p=>p.category===id).length).padStart(2,'0')+'</span></a>'
    ).join('')+'</nav></aside>'
  }
  function hero(p) {
    if (!p) return ''
    return '<section class="hero"><div class="hero-shade"></div><div class="hero-copy"><div class="feature-label">'+icon('sparkles')+'精选文章 <b>/</b> <span>FEATURED</span></div><h1>'+safe(p.title)+'</h1><p>'+safe(p.summary)+'</p><div class="hero-actions"><a class="read-feature" href="'+postUrl(p)+'">阅读全文 '+icon('arrow-right')+'</a>'+meta(p)+'</div></div></section>'
  }
  function home() {
    const recent = posts.filter(p=>p!==feature)
    return hero(feature)+'<div class="columns"><section><div class="section-head">'+heading('最近文章','LATEST NOTES')+'<a class="text-link" href="#/archive">全部文章 '+icon('arrow-up-right')+'</a></div><div class="post-list">'+recent.slice(0,shown).map(postCard).join('')+'</div>'+(recent.length>shown?'<button class="more" id="load-more">加载更多文章 '+icon('chevron-down')+'</button>':'')+'</section>'+sidebar()+'</div>'
  }
  function archive(id) {
    const filtered = id ? posts.filter(p=>p.category===id) : posts
    let year = ''
    const entries = filtered.map(p=>{
      const current = p.date.slice(0,4)
      const prefix = !id && current!==year ? '<h2 class="year">'+current+'</h2>' : ''
      year=current
      return prefix+postCard(p)
    }).join('')
    return '<div class="page-head">'+back+'<div class="overline">'+(id?'TOPIC':'ARCHIVE')+'</div><h1>'+safe(id?topic[id].name:'文章归档')+'</h1><p>共 '+filtered.length+' 篇文章</p></div><div class="columns inner-columns"><div class="post-list">'+(entries || '<p class="quiet">这个栏目还没有文章。</p>')+'</div>'+sidebar(id)+'</div>'
  }
  function article(p) {
    const c=topic[p.category]
    const sections = p.sections.map((s,i) => {
      const verse = s.verse ? '<div class="verse">'+s.verse.map(line=>'<p>'+safe(line)+'</p>').join('')+'</div>' : ''
      return '<section id="part-'+i+'"><h2>'+safe(s.heading)+'</h2>'+s.paragraphs.map(x=>'<p>'+safe(x)+'</p>').join('')+verse+(s.code?'<pre><code>'+safe(s.code)+'</code></pre>':'')+'</section>'
    }).join('')
    const original = p.original
    let originalSection = ''
    if (original && /^https:\/\//.test(original.url)) {
      const link = '<a class="text-link" href="'+safe(original.url)+'" target="_blank" rel="noopener noreferrer">'+safe(original.label)+' · 阅读全文 '+icon('arrow-up-right')+'</a>'
      const frame = original.reader ? '<iframe title="'+safe(p.title)+'原文" src="'+safe(original.reader)+'" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups" loading="lazy"></iframe>' : ''
      originalSection = '<section id="part-original" class="original-source"><h2>原文</h2>'+link+frame+'</section>'
    }
    const source=p.source && /^https?:\/\//.test(p.source.url)?'<p class="source">延伸阅读 · <a href="'+safe(p.source.url)+'" target="_blank" rel="noopener noreferrer">'+safe(p.source.label)+' ↗</a></p>':''
    const author = p.poet ? '原作 · '+safe(p.poet) : '季程跃'
    const intro = p.poet ? '' : '<p class="lead">'+safe(p.summary)+'</p>'
    const originalNav = originalSection ? '<button type="button" data-part="original">原文</button>' : ''
    return '<div class="reading-layout"><article class="reading">'+back+'<div class="article-tag"><a href="#/topic/'+c.id+'">'+tag(c)+'</a></div><h1>'+safe(p.title)+'</h1><div class="byline"><span>'+author+'</span>'+meta(p)+'</div>'+originalSection+intro+sections+source+'<a class="back end-back" href="#/topic/'+c.id+'">'+icon('arrow-left')+'回到'+safe(c.name)+'栏目</a></article><aside class="toc"><h2>本文目录</h2>'+originalNav+p.sections.map((s,i)=>'<button type="button" data-part="'+i+'">'+safe(s.heading)+'</button>').join('')+'</aside></div>'
  }
  function about() {
    return '<article class="about reading">'+back+'<div class="overline">ABOUT</div><h1>关于栈间笔记</h1><div class="byline">季程跃 · 博客作者</div><p class="lead">这里用来沉淀技术经验，我尤其喜欢李白和毛泽东的诗词，也在这里记下日常感悟。</p><h2>我在写什么</h2><p>从算法和 Java 的基础问题出发，记录数据库、缓存、网络编程与消息队列中的取舍，也整理 Spring 和大模型 Agent 的学习笔记。</p><div class="about-topics">'+topics.map(([id,name])=>'<a href="#/topic/'+id+'">'+tag(topic[id])+'</a>').join('')+'</div><h2>个人座右铭</h2><blockquote>天行健，君子以自强不息。<br>地势坤，君子以厚德载物。</blockquote></article>'
  }
  function render(reset=true) {
    let [page='',param=''] = location.hash.replace(/^#\/?/,'').split('/')
    if (page === 'main') page = ''
    let content, title, nav
    const p = page==='post' && posts.find(x=>x.slug===param)
    if (!page) { content=home(); nav='home' }
    else if (page==='archive') {content=archive();title='文章归档';nav='archive'}
    else if (page==='topic' && Object.hasOwn(topic,param)) {content=archive(param);title=topic[param].name;nav='archive'}
    else if (p) { content=article(p);title=p.title }
    else if (page==='about') {content=about();title='关于';nav='about'}
    else {content='<div class="page-head">'+back+'<h1>没有找到这篇笔记</h1><a class="text-link" href="#/archive">浏览文章归档 →</a></div>';title='页面未找到'}
    main.innerHTML=content
    document.title=title ? title+' · 栈间笔记' : '栈间笔记 · 季程跃的个人博客'
    document.querySelectorAll('[data-nav]').forEach(a=>{
      if(a.dataset.nav===nav) a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    })
    main.querySelectorAll('[data-art]').forEach(el=>{
      const c=topic[el.dataset.art]
      window.drawNoteArtwork(el,c.id,c.color,c.label)
    })
    if (reset) window.scrollTo(0,0)
  }
  function search() {
    const normalize = value => value.toLocaleLowerCase().replace(/[\s·.．・]/g,'')
    const q=normalize(searchInput.value)
    const result=posts.filter(p=>normalize([p.title,p.summary,topic[p.category].name,p.poet,p.poet==='毛泽东'?'毛主席':'',...p.sections.flatMap(s=>[s.heading,...s.paragraphs,...(s.verse || []),s.code])].join(' ')).includes(q))
    document.getElementById('search-results').innerHTML='<div class="result-heading" role="status">'+(q?'找到 '+result.length+' 篇文章':'最近文章')+'</div>'+result.slice(0,q?result.length:5).map(p=>'<a class="search-result" href="'+postUrl(p)+'">'+tag(topic[p.category])+'<strong>'+safe(p.title)+'</strong>'+icon('chevron-right')+'</a>').join('')+(!result.length?'<p class="empty">没有找到相关文章，可以试试栏目名称。</p>':'')
  }
  function openSearch() {if(dialog.open)return;searchInput.value='';search();dialog.showModal();searchInput.focus()}
  document.querySelector('.search-open').addEventListener('click',openSearch)
  document.getElementById('search-close').addEventListener('click',()=>dialog.close())
  dialog.addEventListener('click',e=>{if (e.target===dialog || e.target.closest('.search-result'))dialog.close()})
  searchInput.addEventListener('input',search)
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():openSearch()}})
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()})
  main.addEventListener('click',e=>{
    const more=e.target.closest('#load-more')
    if (more) {const count=main.querySelectorAll('.post-card').length;shown+=5;render(false);main.querySelectorAll('.post-card')[count]?.focus({preventScroll:true})}
    const anchor=e.target.closest('[data-part]')
    if(anchor)document.getElementById('part-'+anchor.dataset.part).scrollIntoView({behavior:'smooth'})
  })
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();render();main.focus({preventScroll:true})})
  render(false)
})()
