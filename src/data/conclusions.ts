/**
 * 六年级上册数学 · 二级结论速查
 *
 * 数据约定：
 * - 每条结论只指定一道「挂载题」（hostId），题页底部据此显示轻量回链。
 * - 每道题最多作为一条结论的例题出现，避免同一道题在多张卡里重复。
 * - 例题来源：live = 现题库（可链接到精讲）；archive = 资料归档（页内嵌题干/答案/思路）；
 *   custom = 题库与归档里同型题不足时补充的简短变式。
 */

export type Example =
  | { source: 'live' | 'archive'; id: string; role: string; idea?: string }
  | { source: 'custom'; id: string; role: string; title: string; stem: string; answer: string; idea: string };

export interface Conclusion {
  id: string;
  group: string;
  title: string;
  condition: string;
  formula: string;
  derivation: string;
  hostId: string;
  examples: Example[];
}

export interface ConclusionGroup {
  id: string;
  label: string;
  title: string;
  desc: string;
}

export const conclusionGroups: ConclusionGroup[] = [
  {
    id: '03',
    label: '第 3 单元',
    title: '圆与组合图形',
    desc: '面积比、叶形、半圆、滚动、跑道、墙角扇形与扇形拼组。',
  },
  {
    id: '04',
    label: '第 4 单元',
    title: '百分数',
    desc: '盈亏、折扣、买赠、不变量、分段计价与浓度。',
  },
  {
    id: '06',
    label: '第 6 单元',
    title: '鸽巢问题',
    desc: '至少数公式与最不利原则的三种常见问法。',
  },
  {
    id: '01-02',
    label: '第 1–2 单元',
    title: '分数与工程',
    desc: '连续余下的几分之几、占总数转化、效率与时间、合作工作量。',
  },
  {
    id: '05',
    label: '第 5 单元',
    title: '确定位置',
    desc: '方位角互余换算、观测点对调与方阵行列计数。',
  },
  {
    id: '07',
    label: '第 7 单元',
    title: '负数与数轴 · 补充',
    desc: '数轴上距离与方向：没有说明方向时通常有两个答案。',
  },
];

export const conclusions: Conclusion[] = [
  // ───────────────────── 第 3 单元 · 圆与组合图形 ─────────────────────
  {
    id: 'C01',
    group: '03',
    title: '外方内圆与外圆内方（面积比套组）',
    condition: '圆与正方形同中心，且一个图形内接于另一个。外方内圆：正方形边长＝圆的直径；外圆内方：正方形对角线＝圆的直径。',
    formula: String.raw`设圆半径为 $r$。
- **外方内圆**：$S_{\text{方}}=4r^2$，$S_{\text{圆}}:S_{\text{方}}=\pi:4$，即 $S_{\text{圆}}=\dfrac{\pi}{4}S_{\text{方}}$；四个角的阴影 $=(4-\pi)r^2\approx0.86r^2$。
- **外圆内方**：$S_{\text{方}}=2r^2$，$S_{\text{圆}}:S_{\text{方}}=\pi:2$，即 $S_{\text{方}}=\dfrac{2}{\pi}S_{\text{圆}}$；四块弓形阴影 $=(\pi-2)r^2\approx1.14r^2$。`,
    derivation: String.raw`外方内圆时正方形边长是 $2r$，面积 $4r^2$；外圆内方时正方形用“对角线×对角线÷2”得 $2r^2$。再与 $S_{\text{圆}}=\pi r^2$ 作比即可；已知正方形面积求圆时把 $r^2$ 当整体，不必开方。`,
    hostId: '6A-03-06',
    examples: [
      { source: 'live', id: '6A-03-06', role: '直接套用' },
      { source: 'live', id: '6A-03-04', role: '外圆内方' },
      { source: 'live', id: '6A-03-10', role: '逆向反推' },
      { source: 'live', id: 'S04-15', role: '综合应用' },
    ],
  },
  {
    id: 'C02',
    group: '03',
    title: '正方形里的叶形面积',
    condition: '边长为 $a$ 的正方形内，以两个相对顶点为圆心、以 $a$ 为半径画两个四分之一圆，重叠部分就是叶形。',
    formula: String.raw`$$S_{\text{叶形}}=2\times\dfrac14\pi a^2-a^2=\left(\dfrac{\pi}{2}-1\right)a^2\approx0.57a^2$$`,
    derivation: String.raw`两个四分之一圆面积相加，正方形被盖了两遍，多出来的部分正好是重叠的叶形。也可拆成两片弓形：每片弓形＝$\dfrac14$ 圆－等腰直角三角形。`,
    hostId: '6A-03-03',
    examples: [
      { source: 'live', id: '6A-03-03', role: '直接套用' },
      { source: 'live', id: 'S10-14', role: '重叠面积' },
      { source: 'live', id: 'S05-22', role: '两个半圆重叠' },
      { source: 'live', id: 'S03-19', role: '复杂重叠' },
    ],
  },
  {
    id: 'C03',
    group: '03',
    title: '半圆的周长与面积',
    condition: '封闭的半圆形图形。题目说“半圆的周长”时，边界包含一条直径。',
    formula: String.raw`- 半圆弧长：$\pi r$
- 半圆的周长：$\pi r+2r=(\pi+2)r$
- 半圆的面积：$\dfrac12\pi r^2$`,
    derivation: '半圆的边界是“半段弧长＋直径”，不是整圆周长的一半；面积才是整圆面积的一半。半圆内挖去三角形、拼上三角形时，先看清哪块是半圆、哪块是三角形。',
    hostId: 'S12-14',
    examples: [
      { source: 'live', id: 'S12-14', role: '概念辨析' },
      { source: 'live', id: '6A-03-02', role: '半圆减三角形' },
      { source: 'live', id: 'S12-21', role: '割补求面积' },
      { source: 'live', id: 'S03-10', role: '拼组与割补' },
    ],
  },
  {
    id: 'C04',
    group: '03',
    title: '圆的滚动与自转圈数',
    condition: '圆沿直线或沿另一个圆的外侧做无滑动滚动。求“自己转几圈”看圆心走过的路程。',
    formula: String.raw`- 自转圈数 $=$ 圆心走过的路程 $\div$ 自己一圈的周长。
- 沿直线滚 1 个周长，自转 1 圈。
- 半径为 $r$ 的小圆沿半径为 $R$ 的圆**外侧**滚一周：圆心轨迹半径是 $R+r$，自转圈数
$$n=\dfrac{2\pi(R+r)}{2\pi r}=\dfrac{R+r}{r}=\dfrac{R}{r}+1$$
- 两个一样大的圆，外滚一周转 **2 圈**。`,
    derivation: String.raw`自转一圈对应圆心前进一个小圆周长；圆心走过的路程才是分子。外滚时圆心离大圆圆心多出一个小圆半径，所以路程是 $2\pi(R+r)$，不是大圆周长 $2\pi R$。`,
    hostId: '6A-03-07',
    examples: [
      { source: 'live', id: '6A-03-07', role: '模型起点' },
      { source: 'live', id: '6A-03-08', role: '外滚公式' },
      { source: 'live', id: 'S13-07', role: '折线滚动' },
    ],
  },
  {
    id: 'C05',
    group: '03',
    title: '跑道相邻起跑线的差',
    condition: '标准跑道，相邻跑道道宽为 $d$，直道长度相同，只比较弯道部分。',
    formula: String.raw`- 跑一整圈（两个半圆弯道合起来是一个整圆）：相邻起跑线相差
$$2\pi d$$
- 只跑半圈（如 200 m，只经过一个半圆弯道）：相邻起跑线相差
$$\pi d$$`,
    derivation: String.raw`外道半径比内道多 $d$，整圆周长差 $2\pi(R+d)-2\pi R=2\pi d$；两条直道长度相同，相减正好抵消。只跑半圈时，弯道差也只剩一半。`,
    hostId: 'S04-13',
    examples: [
      { source: 'live', id: 'S04-13', role: '整圈应用' },
      { source: 'live', id: 'S13-12', role: '半圈变式' },
      { source: 'live', id: 'S05-14', role: '逆向判断' },
      { source: 'live', id: 'S06-08', role: '内外圈差值' },
    ],
  },
  {
    id: 'C06',
    group: '03',
    title: '多边形内角处的扇形拼组',
    condition: '在三角形（或四边形）各顶点处画半径相同的扇形，圆心角就是多边形的各个内角。',
    formula: String.raw`- 三角形三个内角处的扇形面积和＝半径相同的**半圆**（$180^\circ$）。
- 四边形四个内角处的扇形面积和＝半径相同的**整圆**（$360^\circ$）。
- 若四边形中有一个直角，另外三个内角处的扇形面积和＝$\dfrac34$ 个圆（$270^\circ$）。`,
    derivation: String.raw`三角形内角和 $180^\circ$、四边形内角和 $360^\circ$，除以 $360^\circ$ 就是占整圆的比例；半径相同时，扇形面积可以直接按圆心角占比合并。`,
    hostId: 'S04-17',
    examples: [
      { source: 'live', id: 'S04-17', role: '直接拼组' },
      { source: 'live', id: 'S05-21', role: '面积应用' },
      { source: 'live', id: 'S12-10', role: '四边形去直角' },
    ],
  },
  {
    id: 'C07',
    group: '03',
    title: '小圆周长和等于大圆周长',
    condition: '若干小圆首尾相接，直径都在同一条大圆直径上，且直径之和等于大圆直径；或若干个半圆的直径和固定。',
    formula: String.raw`设各小圆直径为 $d_1,d_2,\cdots,d_k$，且 $d_1+d_2+\cdots+d_k=D$。
$$C_1+C_2+\cdots+C_k=\pi(d_1+d_2+\cdots+d_k)=\pi D$$
所以：**所有小圆的周长之和＝大圆周长**。沿大半圆和沿几个小半圆走的路程一样长。`,
    derivation: String.raw`把每个小圆周长写成 $\pi d_i$，提出公因数 $\pi$，括号里的直径和正好是大圆直径 $D$。半圆路线同理：各小半圆弧长之和是大半圆弧长。`,
    hostId: 'S05-10',
    examples: [
      { source: 'live', id: 'S05-10', role: '直接套用' },
      { source: 'live', id: 'S04-09', role: '半圆路线比较' },
      { source: 'live', id: '6A-03-09', role: '多个半圆弧' },
    ],
  },
  {
    id: 'C08',
    group: '03',
    title: '墙角拴绳的活动范围',
    condition: '绳子拴在建筑物外墙角或草地一角，活动区域会被墙角挡住；绳长超过某段墙长时，绳子会绕过下一个墙角，需要分段画扇形。',
    formula: String.raw`- 拴在长方形外角、绳长够不到其他墙角：活动范围 $=\dfrac34\pi r^2$（$270^\circ$ 扇形）。
- 拴在草地内角：活动范围 $=\dfrac14\pi r^2$（$90^\circ$ 扇形）。
- 绳子绕过下一个顶点后：新半径＝剩余绳长（原绳长减去已用墙长），新扇形圆心角＝$180^\circ-$ 该顶点内角。
- 把所有能到达的扇形面积相加，注意不重不漏。`,
    derivation: String.raw`建筑物占去一个直角 $90^\circ$，外侧剩下 $360^\circ-90^\circ=270^\circ$；绕过顶点后绳子被墙挡住，只按剩余绳长重新画扇形；草地内角能活动的范围则只有 $90^\circ$。`,
    hostId: 'S03-17',
    examples: [
      { source: 'live', id: 'S03-17', role: '直接套用' },
      { source: 'live', id: 'S04-18', role: '正三角形墙角' },
      { source: 'live', id: 'S04-12', role: '草地内角扇形' },
      { source: 'live', id: 'S10-15', role: '综合：绕过墙角' },
    ],
  },
  {
    id: 'C09',
    group: '03',
    title: '公共空白抵消的面积差模型',
    condition: '两个阴影部分分别与同一块空白拼成两个规则图形（如“三角形＝①＋空白，扇形＝②＋空白”）。',
    formula: String.raw`$$S_{①}-S_{②}=S_{\text{大图形}}-S_{\text{另一个大图形}}$$
不用单独求空白部分面积：谁减谁，要和“①比②多（少）多少”对应。`,
    derivation: '把两个包含空白的等式相减，公共空白正好抵消；剩下的就是两个规则图形的面积差。若题目给的是面积差，反求某条边长或面积时，先把差翻译成两个规则图形之差。',
    hostId: 'S04-19',
    examples: [
      { source: 'live', id: 'S04-19', role: '面积差反求' },
      { source: 'live', id: 'S06-21', role: '面积差反求边长' },
      { source: 'live', id: 'S12-24', role: '综合：半圆与三角形' },
    ],
  },

  // ───────────────────── 第 4 单元 · 百分数 ─────────────────────
  {
    id: 'C10',
    group: '04',
    title: '同售价一赚一亏的整体亏损率',
    condition: String.raw`两件商品售价相同，一件盈利 $p\%$，另一件亏损 $p\%$。两个百分数的单位“1”分别是各自的成本，不是同一个成本。`,
    formula: String.raw`设两件商品售价都是 $S$，赚、亏的百分比都是 $p$（$0<p<100$）。
$$S_{\text{成本}}=\dfrac{S}{1+p}+\dfrac{S}{1-p}=\dfrac{2S}{1-p^2}$$
总售价为 $2S$，所以整体不是不赚不亏，而是**亏损**：
$$\text{整体亏损率}=p^2$$
例如 $p=20\%$ 时，整体亏损 $20\%\times20\%=4\%$。`,
    derivation: String.raw`分别用“售价÷(1±利润率)”求出两件商品的成本，再与总售价比较。也可以用分数化简：总成本是 $\dfrac{2S}{1-p^2}$，与总售价 $2S$ 的差正好是 $p^2$ 的比例。`,
    hostId: 'S07-09',
    examples: [
      { source: 'live', id: 'S07-09', role: '直接套用' },
      {
        source: 'custom',
        id: 'C10-EX3',
        role: '改数验证',
        title: '同售价一赚一亏（改数）',
        stem: String.raw`某文具店同时卖出两个书包，售价都是 150 元。其中一个赚了 25%，另一个亏了 25%。卖出这两个书包，整体是赚还是亏？盈亏率是多少？`,
        answer: '整体亏损 6.25%。',
        idea: String.raw`赚 25% 的成本为 $150\div(1+25\%)=120$ 元，亏 25% 的成本为 $150\div(1-25\%)=200$ 元；总成本 320 元，总售价 300 元，亏损 $20\div320=6.25\%$，也可用 $(25\%)^2=6.25\%$ 核对。`,
      },
      {
        source: 'custom',
        id: 'C10-EX4',
        role: '改数验证',
        title: '同售价一赚一亏（10%）',
        stem: String.raw`某店同时卖出两件商品，售价都是 99 元，其中一件赚了 10%，另一件亏了 10%。卖这两件商品整体是赚还是亏？亏损率是多少？`,
        answer: '整体亏损 1%。',
        idea: String.raw`赚 10% 的成本为 $99\div(1+10\%)=90$ 元，亏 10% 的成本为 $99\div(1-10\%)=110$ 元；总成本 200 元，总售价 198 元，亏损 $2\div200=1\%$，也可用 $(10\%)^2=1\%$ 核对。`,
      },
    ],
  },
  {
    id: 'C11',
    group: '04',
    title: '买 m 送 n 的折扣',
    condition: '同价商品“买 $m$ 件送 $n$ 件”，花 $m$ 件的钱拿到 $m+n$ 件。',
    formula: String.raw`$$\text{折扣率}=\dfrac{m}{m+n}$$
例如买三送一：$\dfrac34=75\%$，即**七五折**；买四送一：$\dfrac45=80\%$，即**八折**。`,
    derivation: '实付相当于 $m$ 份原价，实际拿到 $m+n$ 份商品，原总价是 $m+n$ 份；实付÷原总价就是折扣率。把“几折”换回百分数时，几折就是百分之几十。',
    hostId: 'S08-08',
    examples: [
      { source: 'live', id: 'S08-08', role: '直接套用' },
      { source: 'archive', id: 'S08-13', role: '等价换算', idea: String.raw`打八折就是按原价的 80% 出售，便宜 $1-80\%=20\%$；“买四送一”是花 4 个的钱拿到 5 个，折扣 $4\div5=80\%$，所以可看成买 4 送 1。` },
      {
        source: 'custom',
        id: 'C11-EX3',
        role: '数量应用',
        title: '买四送一：买 20 本实付多少',
        stem: String.raw`一种笔记本每本 12 元，书店搞“买四送一”活动。买 20 本实际要付多少元？相当于打几折？`,
        answer: '实际付 192 元，相当于打八折（80%）。',
        idea: String.raw`买四送一，每 5 本为一组只需付 4 本的钱，折扣为 $4\div(4+1)=80\%$。20 本共有 $20\div5=4$ 组，实付 $4\times4=16$ 本的钱：$16\times12=192$ 元。`,
      },
      {
        source: 'custom',
        id: 'C11-EX4',
        role: '两店比价',
        title: '买五送一与八五折比价',
        stem: String.raw`同一种文具，A 店“买五送一”，B 店打八五折。如果买 6 件，哪家更便宜？`,
        answer: 'A 店更便宜。',
        idea: String.raw`A 店买五送一，花 5 件的钱拿 6 件，实付是原价的 $5\div(5+1)=\dfrac56\approx83.3\%$；B 店是原价的 85%。$83.3\%<85\%$，所以 A 店更便宜。`,
      },
    ],
  },
  {
    id: 'C12',
    group: '04',
    title: '一个量不变，抓不变量统一份数',
    condition: '一部分量始终不变，另一部分量增加或减少，导致它在总量中的百分比改变；也可用于“差不变”或“前后相等”的转化题。',
    formula: String.raw`把**不变的量**统一成相同份数，再看另一部分前后相差几份。
- 例：男生占 $60\%$ → 男∶女 $=3:2$；转来女生后男生占 $50\%$ → 男∶女 $=1:1=3:3$。
- 女生多出 $1$ 份对应 $8$ 人，原来共 $5$ 份：$8\times5=40$ 人。
- 若差不变（如身高与下半身的差），也可把“差”设为统一份数。`,
    derivation: '不变量的人数前后相同，直接把它在两个比中的份数统一；另一部分份数的变化对应实际增减量，求出一份后再求总量。若出现相等关系，就换成占原总数的百分比。',
    hostId: 'S08-21',
    examples: [
      { source: 'live', id: 'S08-21', role: '直接套用' },
      { source: 'live', id: 'S15-04', role: '变式：差不变' },
      { source: 'live', id: 'S08-24', role: '综合：相等关系' },
    ],
  },
  {
    id: 'C13',
    group: '04',
    title: '按利润率定价后再打折',
    condition: '先按“成本＋利润率”定价，再按定价打 $x$ 折出售。利润率以成本为单位“1”，折扣以定价为单位“1”。',
    formula: String.raw`设定价时加的利润率为 $p$，后来打 $x$ 折（九折即 $x=90\%$）。
$$\text{实售价}=\text{成本}\times(1+p)\times x$$
$$\text{实际利润率}=(1+p)\times x-1$$
例如加价 $30\%$ 再打九折：$(1+30\%)\times90\%-1=17\%$。`,
    derivation: '先把成本设为 1，定价就是 $1+p$，打 $x$ 折后售价为 $(1+p)x$；减去成本 1，再除以成本 1，得到实际利润率。反求成本或标价时，按“成本→定价→折后售价”的顺序列方程。',
    hostId: 'S08-16',
    examples: [
      { source: 'live', id: 'S08-16', role: '直接套用' },
      { source: 'archive', id: 'S09-16', role: '同型变式', idea: String.raw`设成本为 100 元，定价为 $100\times(1+30\%)=130$ 元，九折后售价 $130\times90\%=117$ 元，利润 $117-100=17$ 元，实际利润率 $17\%$；也可直接用 $(1+30\%)\times90\%-1=17\%$。` },
      { source: 'archive', id: 'S13-09', role: '逆向反推', idea: String.raw`九折售价仍是进价的 $1+20\%=1.2$ 倍：$150\times1.2=180$ 元；标价 $=180\div90\%=200$ 元。` },
      { source: 'live', id: 'S13-14', role: '逆向辨错' },
    ],
  },
  {
    id: 'C14',
    group: '04',
    title: '先涨价再打折回到原价',
    condition: '原价 $P$ 先涨价 $a$ 元，再按涨价后的价格打 $x$ 折，最终售价恰好等于原价。',
    formula: String.raw`由 $(P+a)x=P$，解得
$$P=\dfrac{a x}{1-x}=a\div\left(\dfrac1x-1\right)$$
例：先涨 $300$ 元再打七五折回原价，原价 $=300\times0.75\div(1-0.75)=900$ 元。`,
    derivation: String.raw`“打 $x$ 折后正好回到原价”说明涨价后的价格是原价的 $\dfrac1x$；涨的 $a$ 元对应原价的 $\left(\dfrac1x-1\right)$，用除法就能反求原价，也可以直接列方程求解。`,
    hostId: 'S12-09',
    examples: [
      { source: 'live', id: 'S12-09', role: '直接套用' },
      {
        source: 'custom',
        id: 'C14-EX3',
        role: '改数验证',
        title: '先涨价再打折回原价（改数）',
        stem: String.raw`一件商品先涨价 50 元，再按涨价后的价格打八折出售，结果售价正好回到原价。这件商品原价是多少元？`,
        answer: '200 元。',
        idea: String.raw`设原价为 $P$ 元，则 $(P+50)\times0.8=P$，解得 $P=200$。也可以想：涨价后的 $20\%$ 正好是涨的 50 元，涨价后是 $250$ 元，原价 $250-50=200$ 元。`,
      },
      {
        source: 'custom',
        id: 'C14-EX4',
        role: '逆向验证',
        title: '先涨价再打八折回原价（80 元）',
        stem: String.raw`一件商品先涨价 80 元，再按涨价后的价格打八折出售，结果售价正好回到原价。这件商品原价是多少元？`,
        answer: '320 元。',
        idea: String.raw`设原价为 $P$ 元：$(P+80)\times0.8=P$，解得 $P=320$。用公式核对：$P=80\times0.8\div(1-0.8)=320$ 元。`,
      },
    ],
  },
  {
    id: 'C15',
    group: '04',
    title: '先卖一部分再打折的利润模型',
    condition: '一批商品按同一利润率定价，先按定价卖出 $f$ 比例，余下 $1-f$ 打折清仓，最终总利润是原期望利润的某个比例。',
    formula: String.raw`设总件数为 $100$、单件成本为 $100$ 最省事。
- 先卖部分利润＝已卖件数×单件利润。
- 余下商品每件要补的利润
$$=\dfrac{\text{目标总利润}-\text{已卖部分利润}}{\text{剩余件数}}$$
- 折后售价＝成本＋该利润，折扣 $=$ 折后售价 $\div$ 定价。`,
    derivation: '打折只影响剩下的那一部分商品；把总件数、单件成本都设成 100，前后两段利润相加等于目标总利润，列式后求剩余商品的单件利润，再除以定价得到折扣。已知折扣反求卖出比例时，设总数为 100 同样好用。',
    hostId: 'S07-16',
    examples: [
      { source: 'live', id: 'S07-16', role: '正向求折扣' },
      { source: 'live', id: 'S12-22', role: '同型变式' },
      { source: 'live', id: 'S13-22', role: '逆向求比例' },
    ],
  },
  {
    id: 'C16',
    group: '04',
    title: '分段计价要分段算',
    condition: '优惠或收费规则按金额区间分档，例如“前 500 元打折、超过 500 元的部分再打折”“前 3 km 起步价、超过部分每千米加收”。',
    formula: String.raw`$$\text{总费用}=\text{第一档金额}\times\text{对应折扣（费率）}+\text{第二档金额}\times\text{对应折扣（费率）}+\cdots$$
- 跨档时先拆成“满档部分＋超出部分”。
- 不能拿总额直接乘最高档折扣；可以先分段算，再相加。`,
    derivation: '每一档只对落入这一段的金额生效，所以逐段算完再求和；反求总费用时，先用已知报销/优惠额反推出“超出部分”，再加回起步或前档部分。',
    hostId: 'S08-22',
    examples: [
      { source: 'live', id: 'S08-22', role: '分段优惠比较' },
      { source: 'live', id: 'S16-06', role: '逆向求总费用' },
      { source: 'live', id: 'S10-12', role: '出租车分段计费' },
    ],
  },
  {
    id: 'C17',
    group: '04',
    title: '浓度题先抓糖（溶质）',
    condition: '两种糖水混合，或糖水倒出一部分再加满水。核心是不变量：加水只增加糖水总量，不增加糖；均匀糖水倒出一半，糖和糖水都减半。',
    formula: String.raw`- 糖的质量 $=$ 糖水质量 $\times$ 含糖率。
- 混合：糖量相加、糖水总量相加，再算新浓度：
$$\text{新浓度}=\dfrac{m_1c_1+m_2c_2}{m_1+m_2}$$
- 倒出一半再加水至满杯：糖变为原来的一半，浓度也变为原来的一半。`,
    derivation: '不要把两个浓度直接相加或平均，先分别算出糖的质量，再除以混合后的糖水总质量；加水题只改变总量，抓“糖不变”就能快速列式。',
    hostId: 'S07-14',
    examples: [
      { source: 'live', id: 'S07-14', role: '混合后加水' },
      { source: 'live', id: 'S13-15', role: '倒出再加水辨析' },
      {
        source: 'custom',
        id: 'C17-EX3',
        role: '改数验证',
        title: '两种糖水混合（改数）',
        stem: String.raw`把 200 g 含糖率 20% 的糖水与 300 g 含糖率 10% 的糖水混合，混合后的糖水含糖率是多少？`,
        answer: '14%。',
        idea: String.raw`先算糖：$200\times20\%=40$ g，$300\times10\%=30$ g，共 70 g；糖水共 $200+300=500$ g，含糖率 $70\div500=14\%$。`,
      },
    ],
  },

  // ───────────────────── 第 6 单元 · 鸽巢问题 ─────────────────────
  {
    id: 'C18',
    group: '06',
    title: '至少数公式',
    condition: '把 $n$ 个物体任意放进 $m$ 个抽屉（$n>m$），求“至少有一个抽屉至少有几个”。',
    formula: String.raw`$$n\div m=q\cdots\cdots r$$
- 若 $r>0$：至少数 $=q+1$。
- 若 $r=0$：正好平均分完，至少数 $=q$，**不再加 1**。`,
    derivation: '先尽量平均分，每个抽屉放 $q$ 个；余下 $r$ 个还要放进某些抽屉，所以至少有一个抽屉到 $q+1$ 个；整除时每个抽屉正好 $q$ 个已经是最低可达值，不加 1。',
    hostId: '6A-06-07',
    examples: [
      { source: 'live', id: '6A-06-07', role: '有余数' },
      { source: 'live', id: '6A-06-08', role: '整除不加 1' },
      { source: 'live', id: '6A-06-12', role: '属相抽屉' },
      { source: 'live', id: 'S15-07', role: '血型抽屉' },
    ],
  },
  {
    id: 'C19',
    group: '06',
    title: '保证 k 个同色/同屉：最不利＋1',
    condition: '有 $m$ 种颜色（或 $m$ 个抽屉），每种数量足够，要“保证”出现 $k$ 个同色（或某屉至少 $k$ 个）。',
    formula: String.raw`$$N=m(k-1)+1$$
最坏情况先让每种只有 $k-1$ 个，共 $m(k-1)$ 个仍不达标；再取 1 个必有一种凑满 $k$ 个。反求“保证至少 $k$ 个时总数最少”也是同一个式子。`,
    derivation: '“保证”就是堵住最坏情况：先把每种颜色都取到差 1 个，仍凑不出 $k$ 个同色；此时再多 1 个，无论是什么颜色，都会使某一种达到 $k$ 个。',
    hostId: '6A-06-04',
    examples: [
      { source: 'live', id: '6A-06-04', role: '直接套用' },
      { source: 'live', id: '6A-06-09', role: 'k＝2 基础' },
      { source: 'live', id: '6A-06-10', role: 'k＝3 变式' },
      { source: 'live', id: '6A-06-02', role: '反求抽屉/本数' },
    ],
  },
  {
    id: 'C20',
    group: '06',
    title: '指定颜色保证 k 个：先取光其他颜色',
    condition: '不是“任意一种颜色”，而是指定要某种颜色（如红球、黄球、3 的倍数）至少 $k$ 个。',
    formula: String.raw`$$\text{最少取数}=N_{\text{其他}}+k$$
最坏先把所有不符合要求的全部取完，再取 $k$ 个目标颜色才保证达标。`,
    derivation: '限定颜色时，其他颜色无论取多少个都不算数；最坏情况是把其他颜色全部取光，再从目标颜色里取 $k$ 个，所以答案是“其他总数＋$k$”。',
    hostId: '6A-06-06',
    examples: [
      { source: 'live', id: '6A-06-06', role: '直接套用' },
      { source: 'live', id: 'S12-07', role: '按倍数分类' },
      { source: 'live', id: 'S12-08', role: '同型变式' },
    ],
  },
  {
    id: 'C21',
    group: '06',
    title: '保证两个不同色：先取光最多的一种',
    condition: '至少有两种颜色，要求保证取出的球中出现两个不同颜色。',
    formula: String.raw`$$\text{最少取数}=\text{数量最多的那一种球数}+1$$
最坏先把最多的一种颜色全部取完，里面仍然全同色；再取 1 个只能来自别的颜色，必出现不同色。`,
    derivation: '要“不同色”，最坏情况是一直取到同一种颜色；只有把数量最多的那种取光，才一定无法继续只取这一种。因此最多的一种数量加 1 就是临界点。',
    hostId: 'S15-14',
    examples: [
      { source: 'live', id: 'S15-14', role: '概念辨析' },
      {
        source: 'custom',
        id: 'C21-EX1',
        role: '改数验证',
        title: '球数不同，保证两个不同色',
        stem: String.raw`一个盒子里有红球 8 个、黄球 5 个、蓝球 3 个。至少摸出几个球，才能保证摸出的球中有两个颜色不同？`,
        answer: '9 个。',
        idea: String.raw`最坏情况先摸完数量最多的红球 8 个，此时还没有两个颜色；再摸 1 个一定来自黄球或蓝球，共 $8+1=9$ 个。`,
      },
      {
        source: 'custom',
        id: 'C21-EX2',
        role: '四种颜色',
        title: '四种颜色，保证两个不同色',
        stem: String.raw`袋子里有红、黄、蓝、白四种颜色的球，数量分别是 12 个、7 个、5 个、4 个。至少摸出几个球，才能保证有两个球颜色不同？`,
        answer: '13 个。',
        idea: String.raw`最坏情况先把最多的 12 个红球全部摸出，仍然只有一种颜色；再摸 1 个必为其他颜色，所以至少 $12+1=13$ 个。`,
      },
    ],
  },

  // ───────────────────── 第 1–2 单元 · 分数与工程 ─────────────────────
  {
    id: 'C22',
    group: '01-02',
    title: '连续“余下的几分之几”',
    condition: '先取走全长的 $p$，再取走“余下的” $q$，求最后剩下的占全长的几分之几。',
    formula: String.raw`$$\text{最后剩下占全长}=(1-p)(1-q)$$
例：先用 $\dfrac13$，再用余下的 $\dfrac25$，剩下
$$\left(1-\dfrac13\right)\times\left(1-\dfrac25\right)=\dfrac23\times\dfrac35=\dfrac25$$`,
    derivation: '第一次用后剩 $1-p$，第二次剩它的 $1-q$，两次相乘即可。第二次的单位“1”是“余下的”，不是全长；如果题目给的是具体长度，再乘全长。',
    hostId: '6A-01-07',
    examples: [
      { source: 'live', id: '6A-01-07', role: '直接套用' },
      { source: 'live', id: '6A-01-08', role: '量率对应' },
      { source: 'live', id: 'S01-12', role: '连乘算式' },
    ],
  },
  {
    id: 'C23',
    group: '01-02',
    title: '“是另外三人的 1/n”换成占总数',
    condition: String.raw`若干对象中，甲是“其余部分总和的 $\dfrac1n$”。`,
    formula: String.raw`$$\text{甲占全部总量的}\dfrac{1}{n+1}$$
例：甲是另外三人的一半（$\dfrac12$）→ 甲占四人总数的 $\dfrac13$；甲是另外三人的 $\dfrac13$ → 甲占四人总数的 $\dfrac14$。`,
    derivation: String.raw`设其余部分为 $n$ 份，甲就是 1 份，全部一共 $n+1$ 份，所以甲占 $\dfrac{1}{n+1}$。把每个人的“占其余”都换成“占总数”后，剩下的差对应具体数量。`,
    hostId: 'S11-15',
    examples: [
      { source: 'live', id: 'S11-15', role: '直接套用' },
      {
        source: 'custom',
        id: 'C23-EX1',
        role: '基础换算',
        title: '把“其余部分的 1/3”换成分率',
        stem: String.raw`六（2）班男生人数是女生人数的 $\dfrac13$。男生人数占全班人数的几分之几？如果全班有 40 人，男生有多少人？`,
        answer: String.raw`男生占全班的 $\dfrac14$，男生有 10 人。`,
        idea: String.raw`把女生看作 3 份，男生就是 1 份，全班共 4 份，男生占全班的 $\dfrac{1}{1+3}=\dfrac14$；$40\times\dfrac14=10$ 人。`,
      },
      {
        source: 'custom',
        id: 'C23-EX2',
        role: '三人分苹果',
        title: '两个“其余”条件求总数',
        stem: String.raw`甲、乙、丙三人分一箱苹果。甲分得的是乙、丙总和的 $\dfrac12$，乙分得的是甲、丙总和的 $\dfrac13$，丙分得 20 个。这箱苹果共有多少个？`,
        answer: '48 个。',
        idea: String.raw`甲占三人总数的 $\dfrac{1}{2+1}=\dfrac13$，乙占三人总数的 $\dfrac{1}{3+1}=\dfrac14$，丙占 $1-\dfrac13-\dfrac14=\dfrac{5}{12}$。丙的 20 个对应 $\dfrac{5}{12}$，总数 $20\div\dfrac{5}{12}=48$ 个。`,
      },
    ],
  },
  {
    id: 'C24',
    group: '01-02',
    title: '效率变化，时间反比',
    condition: '工作总量不变，效率提高 $p$ 或变成原来的 $k$ 倍。',
    formula: String.raw`- 新效率 $=$ 原效率 $\times(1+p)$
- 新时间 $=$ 原时间 $\div(1+p)=\dfrac{\text{原时间}}{1+p}$
例：效率提高 $\dfrac14$，新效率是原来的 $\dfrac54$，时间变成原来的 $\dfrac45$。`,
    derivation: '工作总量＝效率×时间；总量不变时，效率与时间成反比。注意“时间缩短了几分之几”和“效率提高了几分之几”不是同一个分数。',
    hostId: '6A-02-03',
    examples: [
      { source: 'live', id: '6A-02-03', role: '直接套用' },
      { source: 'live', id: '6A-02-02', role: '效率变倍数' },
      { source: 'live', id: 'S08-23', role: '逆向：求效率提高百分比' },
    ],
  },
  {
    id: 'C25',
    group: '01-02',
    title: '合作同时间，工作量比＝效率比',
    condition: '两人（或两队）单独完成同一工程分别需 $a$、$b$，合作过程中工作时间相同。',
    formula: String.raw`相同时间内，工作量之比＝效率之比
$$W_1:W_2=\dfrac1a:\dfrac1b=b:a$$
多出的份数对应实际多做的量；若要算各占总工作量的比例，再除以总份数。`,
    derivation: '工作量＝效率×时间，时间相同，工作量与效率成正比；而效率是单独完成时间的倒数。把各自单独时间取倒数再化成整数比，就是合作时的工作量比。',
    hostId: 'S09-18',
    examples: [
      { source: 'live', id: 'S09-18', role: '直接套用' },
      {
        source: 'custom',
        id: 'C25-EX1',
        role: '求占总量的比例',
        title: '合作完成时的工作量比（直接）',
        stem: String.raw`一项工程，甲单独做需要 4 小时，乙单独做需要 6 小时。两人合作完成这项工程时，甲完成了总工程的几分之几？`,
        answer: String.raw`$\dfrac35$。`,
        idea: String.raw`效率比 $\dfrac14:\dfrac16=3:2$；合作时间相同，工作量比也是 $3:2$，所以甲占总工作量的 $\dfrac{3}{3+2}=\dfrac35$。`,
      },
      {
        source: 'custom',
        id: 'C25-EX2',
        role: '数量差反求总量',
        title: '合作零件数：效率比对应数量差',
        stem: String.raw`一批零件，甲单独做需要 6 天，乙单独做需要 9 天。两人合作完成这批零件时，甲比乙多做了 12 个。这批零件共有多少个？`,
        answer: '60 个。',
        idea: String.raw`效率比 $\dfrac16:\dfrac19=3:2$，所以合作时工作量比也是 $3:2$。甲比乙多 1 份，对应 12 个，1 份是 12 个；总数 $3+2=5$ 份，共 $12\times5=60$ 个。`,
      },
    ],
  },

  // ───────────────────── 第 5 单元 · 确定位置 ─────────────────────
  {
    id: 'C26',
    group: '05',
    title: '方位角的互余换算与反向描述',
    condition: '描述同一条射线时换“从哪个方向起量”；或把观测点与目标点对调。',
    formula: String.raw`- **同一射线**：东偏北 $\alpha^\circ$＝北偏东 $(90-\alpha)^\circ$（其余三组同理，两个角互余）。
- **观测点互换**：北偏东 $\alpha^\circ$ 反过来是南偏西 $\alpha^\circ$，距离不变；角度**不能**写成 $90^\circ-\alpha^\circ$。
- “在”字后面才是观测点。`,
    derivation: String.raw`正东与正北的夹角是 $90^\circ$，所以同一射线从东量还是从北量，两个角相加是 $90^\circ$；对调观测点后方向完全相反（北↔南、东↔西），角度和距离本身不变。`,
    hostId: '6A-05-06',
    examples: [
      { source: 'live', id: '6A-05-06', role: '互余换算' },
      { source: 'live', id: 'S01-03', role: '观测点对调' },
      { source: 'live', id: '6A-05-05', role: '同题多观测点' },
      { source: 'live', id: 'S06-13', role: '易错辨析' },
    ],
  },
  {
    id: 'C27',
    group: '05',
    title: '方阵中“从前数第 a、从后数第 b”',
    condition: '整齐方阵（或队列），同一个位置从前面数和从后面数，位于同一行/列上。',
    formula: String.raw`- 总行数（或总列数）$=a+b-1$。
- 方阵总人数＝行数×列数。
（同一人从两头数，被数了两次，所以要减 1。）`,
    derivation: '从前数到这个人有 $a$ 人，从后数到这个人有 $b$ 人；两次数法把这个人重复数了一次，因此总行数（或总列数）是 $a+b-1$。分别求出行数和列数，再相乘。',
    hostId: 'S09-15',
    examples: [
      { source: 'live', id: 'S09-15', role: '直接套用' },
      {
        source: 'custom',
        id: 'C27-EX1',
        role: '行列分别算',
        title: '方阵人数：行列分别相加再减 1',
        stem: String.raw`同学们排成一个方阵，小明从前面数在第 3 行，从后面数在第 4 行；从左边数在第 2 列，从右边数在第 5 列。这个方阵共有多少人？`,
        answer: '36 人。',
        idea: String.raw`行数 $=3+4-1=6$，列数 $=2+5-1=6$，方阵共有 $6\times6=36$ 人。`,
      },
      {
        source: 'custom',
        id: 'C27-EX2',
        role: '反求每边人数',
        title: '方阵每边人数：两个方向数同一人',
        stem: String.raw`一个正方形方阵中，小林从前面数在第 5 行，从后面数也在第 5 行；从左边数在第 2 列，从右边数在第 8 列。这个方阵一共有多少人？`,
        answer: '81 人。',
        idea: String.raw`行数 $=5+5-1=9$，列数 $=2+8-1=9$，共有 $9\times9=81$ 人。`,
      },
    ],
  },

  // ───────────────────── 第 7 单元 · 负数与数轴 ─────────────────────
  {
    id: 'C28',
    group: '07',
    title: '数轴上与某点相距 d 的点',
    condition: '已知数轴上一点表示的数 $a$，另一个点与它相距 $d$ 个单位，但没有说明在哪一侧。',
    formula: String.raw`$$|x-a|=d\Rightarrow x=a-d\ \text{或}\ x=a+d$$
没有说明方向时有两个答案；若题目限定“右边”或“左边”，才只取一个。`,
    derivation: '数轴上的距离是绝对差；距离为 $d$ 的点可以在已知点的左边，也可以在右边。把两个方向都走一遍，负数和正数都要保留。',
    hostId: 'S02-12',
    examples: [
      { source: 'live', id: 'S02-12', role: '直接套用' },
      { source: 'live', id: 'S02-21', role: '左右移动' },
      {
        source: 'custom',
        id: 'C28-EX1',
        role: '改数验证',
        title: '数轴上相距 5 个单位的点',
        stem: String.raw`数轴上点 A 表示 $-3$，点 B 与点 A 相距 5 个单位长度。点 B 表示什么数？`,
        answer: String.raw`$2$ 或 $-8$。`,
        idea: String.raw`点 B 可能在 A 的右边，也可能在左边：$-3+5=2$，$-3-5=-8$。没有说明方向时，两个答案都要保留。`,
      },
    ],
  },
];