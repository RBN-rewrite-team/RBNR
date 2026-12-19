import{$i as e,A as t,B as n,Ii as r,Ki as i,Ri as a,Ui as o,Vi as s,Wi as c,Yr as l,g as u,ua as d}from"./index-vfNYAgaq.js";function f(){if(t.help.page>=4321)return;let e=1;t.help.page>=2125&&(t.help.milestone=Math.max(t.help.milestone,1)),t.help.page>=3200&&(t.help.milestone=Math.max(t.help.milestone,2)),t.help.milestone==1&&(e=2),t.help.milestone==2&&(e=3),t.help.page>=1e3?t.help.page+=Math.random()>.99**(t.help.page-1e3)**.6128816287219059?-1:e:t.help.page++}function p(){t.help.page=Math.min(Math.max(t.help.page-1,1),1e3)}var m={shortcut_ordinal:{show(){return!0},text:`1`,page:1}};function h(e){return Object.keys(m).includes(e)}function g(e){h(e)&&(t.help.page=m[e].page)}var _=i({setup(){return()=>c(r,null,[c(`div`,{style:`position:sticky;top: 5px; `},[c(`p`,null,[n(t.help.page)]),c(`div`,{style:`display: flex; justify-content: center; align-items: center; margin-top: 5px;background: var(--background-color) `},[c(`button`,{class:`clickable_button`,onClick:p},[o(`-`)]),Object.entries(m).map(e=>c(`button`,{class:`clickable_button`,onClick:()=>g(e[0])},[e[1].text])),c(`button`,{class:`clickable_button`,onClick:f},[o(`+`)])]),c(`div`,{style:`margin: auto;`},[c(`div`,{class:`center_line`},null)])])])}}),v=`欢迎来到RBNR！
这个游戏由三个人写代码 VeryrrDefine, 0100000000a7, Seanxlx。
一些游戏内容策划是这三个人和其他一些人完成的（详情可见“关于游戏”页面）
游戏内部制作组时常有分歧，因此部分机制可能会发生改变。
由于某些人的操作，游戏会强制让你观看剧情。

游戏一开始会拥有0数值。你可以通过后继按钮来使数值增加。
你可以通过点击下面的U0-1 U0-2 U0-3来购买升级，它们会花费数值。 
B0-1是一个特殊的升级，你可以重复点击购买他，价格也会随之增长。

B0-1可以实现后继按钮的自动化，这在后面有用。

在到达1000数值后，你可以购买U0-3，解锁加法层级。

游戏由8个层级组成： 后继 加法 \\!001 乘法 指数 序数 九头蛇 非递归 证明论 \\!

当前终局: \\!001 到达序数MMS Limit\\!`,y=`Welcome to RBNR!
This game was coded by three individuals: VeyrrDefine, 0100000000a7, and Seanxlx.
Some game content design was completed by these three and others (details available on the “About the Game” page).
Internal disagreements within the development team are common, so certain mechanics may change.
Due to certain individuals' actions, the game will force you to watch cutscenes.

You start the game with 0 Number. You can increase your Number by clicking the Successor button.
You can purchase upgrades by clicking U0-1, U0-2, or U0-3 below. These upgrades consume Number.
B0-1 is a special upgrade. You can repeatedly click to purchase it, with its price increasing each time.

B0-1 automates the Successor button, which proves useful later.

Upon reaching 1000 Number, you can purchase U0-3 to unlock the Addition Layer.

Game has 8 layers: Successor, Addition, \\!001  Multiplication, Exponentiation, Ordinal, Hydra, Non Recursion, Proof Theory \\!

Current Endgame: \\!001 Reach MMS Limit after 2th Retribution\\!`,b=`基础加法能量的计算公式为
\\(\\frac{x}{1000}\\)，其中\\(x\\)为总共的数值。

基础乘法能量的计算公式为
\\((x-3124)^{0.01}\\)，其中\\(x\\)为总共的加法能量。`,x=`The formula of Addition Power gain is
\\(\\frac{x}{1000}\\), there \\(x\\) is total number amount.


\\!001 The formula of Multiplication Power gain is
\\((x-3124)^{0.01}\\), there \\(x\\) is total addition power amount. \\!`,S=[{page:1,get content(){return l.global.locale.value==`zh-CN`?v:y},unlocked(){return!0}},{page:2,get content(){return l.global.locale.value==`zh-CN`?b:x},unlocked(){return!0}}],C=i({setup(){return function(){return c(r,null,[(()=>{let e=S.findIndex(e=>e.page==t.help.page);if(e==-1)return``;let n=S[e];return!n.unlocked||n.unlocked()?u(n.content):``})()])}}}),w={class:`main`},T=i({__name:`Help`,setup(t){return(t,n)=>(e(),s(`div`,w,[c(d(_)),a(`div`,null,[c(d(C))])]))}});export{T as default};