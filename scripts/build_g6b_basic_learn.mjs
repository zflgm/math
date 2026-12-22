// 生成「学习」合并页：交互动效 + 核心要点 + 例题与练一练。
// 用法：node scripts/build_g6b_basic_learn.mjs
// 输入：g6b-math/20_animations/unit-xx/<动画>.html（原动画，不动）
// 输出：public/g6b/basic/learn/unit-xx/<CODE>_<标题>.html
//
// 约定：
//   - 每课只保留动画里真正需要动手的一块（keepSections），其余动画卡片隐藏但仍留在 DOM 里，避免原动画脚本报错；
//   - 自动演示类按钮统一隐藏（hideIds），只留「下一步 / 重置 / 点按钮」这类自己的操作；
//   - must 只收「定义 / 公式 / 法则」这类不记就做不了题的硬知识，有几条写几条（0–3 条），不凑数；
//   - 学习页与精讲题库完全分离，页面不放任何题库入口。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..', 'g6b-math');
const OUT = path.join(ROOT, 'public', 'g6b', 'basic', 'learn');

const LESSONS = [
  {
    code: 'U1-01', unitId: '01', unitTitle: '比和比例关系', seq: 1, title: '比的意义与比值', pages: 'p1–3', minutes: 10,
    anim: 'unit-01/比的意义.html', keepSections: [0],
    must: [
      '<b>比的意义</b>：两个数相除又叫做两个数的比。2:1 读作“2 比 1”，也可以写成分数形式 2/1，仍读作“2 比 1”。',
      '<b>各部分与比值</b>：比号前面的数叫前项，后面的数叫后项；前项除以后项所得的商叫比值。2:1 的比值是 2÷1=2。',
      '<b>字母式</b>：a:b = a÷b = a/b（b≠0）。',
    ],
    examples: [
      {
        no: '例 1', src: '教材 p3 例 1',
        q: '王叔叔身高 1.75 m，体重 83 kg。BMI = 体重 ÷ 身高²，中国成年人正常范围是 18.5～23.9（低于 18.5 偏瘦，高于 23.9 偏胖）。王叔叔的体重情况怎样？',
        tip: '计算提示：教材直接给出了 83 ÷ 1.75² ≈ 27.1 的结果，没有要求手算。这题重点是把数量关系列成“体重 ÷ 身高²”再对照标准判断；课堂上计算可用计算器完成。',
        sol: 'BMI = 83 ÷ 1.75²。<br>1.75² = 3.0625，83 ÷ 3.0625 ≈ 27.1（kg/m²）。<br>27.1 &gt; 23.9，王叔叔偏胖，应加强锻炼。',
      },
      {
        no: '例 2', src: '教材 p1、p3',
        q: '求下面各比的比值，并说一说比值的实际含义。<br>（1）面粉和水的质量比 2:1；<br>（2）国旗的长和高的比是 3:2；<br>（3）爸爸用 50 元买了 5 kg 苹果，总价与数量的比 50:5。',
        sol: '（1）2÷1=2，比值是 2，表示面粉的质量是水的质量的 2 倍。<br>（2）3÷2=3/2（=1.5），比值是 3/2，表示国旗长是高的 3/2。<br>（3）50÷5=10，比值是 10，表示苹果的单价是 10 元/kg。',
      },
    ],
    quiz: [
      { q: '按面粉和水的质量比 2:1 配制一杯配比液，面粉 300 g，水应该是多少克？', a: '150 g（300÷2=150）' },
      { q: '面粉 600 g，水 300 g，面粉和水的比是（　　），比值是（　　）。', a: '2 : 1，比值是 2' },
    ],
  },
  {
    code: 'U1-02', unitId: '01', unitTitle: '比和比例关系', seq: 2, title: '比的基本性质与化简比', pages: 'p4–6', minutes: 10,
    anim: 'unit-01/U1-02_比的基本性质.html', keepSections: [0], hideIds: ['autoBtn'],
    must: [
      '<b>比的基本性质</b>：比的前项和后项同时乘或除以相同的数（0 除外），比值不变。a:b = (a×k):(b×k) = (a÷k):(b÷k)（k≠0）。',
      '<b>最简单的整数比</b>：比的前项和后项都是整数，且只有公因数 1。',
      '<b>化简比</b>：整数比前后项同时除以最大公因数；分数比先同时乘分母的最小公倍数；小数比先化成整数比；带单位的比先统一单位。',
    ],
    examples: [
      {
        no: '例 1', src: '教材 p5 例 2',
        q: '把下面各比化成最简单的整数比：<br>（1）1/6 : 2/9；（2）0.75 : 2。',
        sol: '（1）1/6 : 2/9 = (1/6×18) : (2/9×18) = 3 : 4（18 是 6 和 9 的最小公倍数）。<br>（2）0.75 : 2 = (0.75×100) : (2×100) = 75 : 200 = (75÷25) : (200÷25) = 3 : 8。',
      },
      {
        no: '例 2', src: '带单位的比',
        q: '化简下面各比：3 kg : 800 g。',
        sol: '先统一单位：3 kg = 3000 g。<br>3 kg : 800 g = 3000 : 800 = (3000÷200) : (800÷200) = 15 : 4。',
      },
    ],
    quiz: [
      { q: '把 32 : 16 化成最简单的整数比。', a: '2 : 1' },
      { q: '把 0.15 : 0.3 化成最简单的整数比。', a: '1 : 2' },
    ],
  },
  {
    code: 'U1-03', unitId: '01', unitTitle: '比和比例关系', seq: 3, title: '比例的意义和基本性质', pages: 'p7–9', minutes: 10,
    anim: 'unit-01/U1-03_比例的意义和基本性质.html', keepSections: [2],
    must: [
      '<b>比例的意义</b>：表示两个比相等的式子叫作比例。',
      '<b>比例的项</b>：组成比例的四个数叫作比例的项；两端的两项叫作外项，中间的两项叫作内项（分数形式也按位置判断）。',
      '<b>比例的基本性质</b>：在比例里，两个外项的积等于两个内项的积。a:b = c:d → a×d = b×c（a、b、c、d 都不为 0）。',
    ],
    examples: [
      {
        no: '例 1', src: '判断四个数能否组成比例',
        q: '判断下面每组中的四个数能否组成比例，能组成的写出一个比例并验证。<br>（1）3、1.5、4、2；（2）2、3、4、5。',
        sol: '（1）能。3×2 = 6，1.5×4 = 6，乘积相等；如 3:1.5 = 4:2，两边比值都是 2。<br>（2）不能。2×5 = 10 而 3×4 = 12，2×4 = 8 而 3×5 = 15，2×3 = 6 而 4×5 = 20，找不到乘积相等的两组数。',
      },
    ],
    quiz: [
      { q: '6 : 3 和 8 : 5 能组成比例吗？', a: '不能。6:3=2，8:5=1.6，比值不相等。' },
      { q: '0.2 : 2.5 和 4 : 50 能组成比例吗？', a: '能。0.2:2.5=0.08，4:50=0.08，两个比的比值相等。' },
    ],
  },
  {
    code: 'U1-04', unitId: '01', unitTitle: '比和比例关系', seq: 4, title: '解比例', pages: 'p9–11', minutes: 10,
    anim: 'unit-01/U1-04_解比例.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>解比例</b>：根据比例的基本性质，已知比例中的任何三项，就可以求出这个比例中的未知项；求比例中的未知项，叫作解比例。',
      '<b>依据</b>：外项积＝内项积。把比例改写成含未知项的乘积等式，再求未知项（如 104:a = 16:9 → 16a = 104×9）。',
    ],
    examples: [
      {
        no: '做一做', src: '教材 p10 做一做',
        q: '解比例：2.4/1.5 = 6/a。',
        sol: '2.4 和 a 是外项，1.5 和 6 是内项。<br>2.4a = 1.5×6（外项积＝内项积）<br>2.4a = 9<br>a = 9÷2.4 = 3.75<br>检验：2.4×3.75 = 9，1.5×6 = 9，外项积＝内项积，正确。',
      },
    ],
    quiz: [
      { q: '解比例：0.8 : 4 = a : 8。', a: '4a = 0.8×8，4a = 6.4，a = 1.6。' },
      { q: '解比例：2/9 = 8/a。', a: '2a = 9×8，2a = 72，a = 36。' },
    ],
  },
  {
    code: 'U1-05', unitId: '01', unitTitle: '比和比例关系', seq: 5, title: '正比例', pages: 'p12–16', minutes: 12,
    anim: 'unit-01/U1-05_正比例.html', keepSections: [2, 3], hideIds: ['carAutoBtn'], hideSelectors: ['.read-outs'],
    must: [
      '<b>正比例的意义</b>：两个相关联的量，一个量变化，另一个量也随着变化；如果相对应的两个数的比值一定，这两个量就叫作成正比例的量，它们的关系叫作正比例关系。',
      '<b>字母表示</b>：y/x = k 或 y = kx（k 一定，k≠0）。',
      '<b>正比例图象</b>：是一条经过原点的直线。',
    ],
    examples: [
      {
        no: '做一做', src: '教材 p14',
        q: '森林面积与对应的可供氧人数如下：森林面积 2、3、4、5 公顷，可供氧人数 2000、3000、4000、5000 人。<br>（1）写出森林面积与可供氧人数的比，并求比值；（2）说明比值的实际意义；（3）成正比例吗？为什么？（4）8 公顷森林大约可供氧多少人？',
        sol: '（1）2:2000 = 3:3000 = 4:4000 = 5:5000 = 1:1000，比值都是 1/1000。<br>（2）每公顷森林大约可供氧 1000 人（或每供氧 1 人约需 1/1000 公顷森林）。<br>（3）成正比例。因为 森林面积÷可供氧人数 = 1/1000（一定），比值一定。<br>（4）8×1000 = 8000（人），8 公顷森林大约可供氧 8000 人。',
      },
      {
        no: '练习三', src: '教材 p15 第 2 题',
        q: '判断下面各题中的两个量是否成正比例，并说明理由。<br>（1）正方体的表面积与它的棱长；（2）一个人的身高与他的年龄。',
        sol: '（1）不成正比例。表面积÷棱长 = 6×棱长，比值随棱长变化（棱长 1 cm 时比值 6，棱长 2 cm 时比值 12）。<br>（2）不成正比例。身高与年龄的比值不一定（如 8 岁时身高 1.3 m、30 岁时身高 1.75 m，比值不同）。',
      },
    ],
    quiz: [
      { q: '判断：小麦每公顷产量一定，小麦的总产量与种植面积成正比例吗？为什么？', a: '成正比例。因为 总产量÷种植面积 = 每公顷产量（一定），比值一定。' },
      { q: '已知 y 与 x 成正比例，当 x=2 时 y=5。当 x=6 时，y 是多少？', a: 'y/x = 5÷2 = 2.5，y = 2.5×6 = 15。' },
      { q: '看本页上面的正比例图象（不计算，直接读图）：行驶 5.5 小时约行多少千米？行驶 210 km 约需多少小时？', a: '先描点连线：5.5 小时对应图上约 330 km；210 km 对应图上约 3.5 小时。' },
    ],
  },
  {
    code: 'U1-06', unitId: '01', unitTitle: '比和比例关系', seq: 6, title: '比例尺', pages: 'p17–20', minutes: 10,
    anim: 'unit-01/U1-06_比例尺.html', keepSections: [2], hideIds: ['autoBtn'],
    must: [
      '<b>比例尺</b>：一幅图的图上距离和实际距离的比，叫作这幅图的比例尺。图上距离:实际距离 = 比例尺。比例尺是一个比，不带单位；计算时单位要统一。',
      '<b>缩小与放大</b>：前项是 1 的是缩小比例尺（如 1:5000000）；后项是 1 的是放大比例尺（如 2:1）。',
      '<b>求距离</b>：实际距离 = 图上距离 ÷ 比例尺；图上距离 = 实际距离 × 比例尺（比例尺写成分数形式计算）。',
    ],
    examples: [
      {
        no: '教材例 1', src: '教材 p18 例 1',
        q: '两地之间的实际距离是 120 km，在一幅地图上量得两地的图上距离是 2.4 cm。这幅地图的比例尺是多少？',
        sol: '先统一单位：120 km = 12000000 cm。<br>图上距离:实际距离 = 2.4:12000000 = 1:5000000。<br>答：这幅地图的比例尺是 1:5000000。',
      },
    ],
    quiz: [
      { q: '一个零件的高是 5 mm，在图纸上的高是 2 cm。这幅图纸的比例尺是多少？', a: '2 cm = 20 mm，20:5 = 4:1，这幅图纸的比例尺是 4:1。' },
      { q: '在比例尺是 1:5000000 的地图上，量得甲、乙两地之间的图上距离是 3.6 cm，甲、乙两地的实际距离是多少千米？', a: '3.6×5000000 = 18000000（cm），18000000 cm = 180 km，实际距离是 180 km。' },
    ],
  },
  {
    code: 'U1-07', unitId: '01', unitTitle: '比和比例关系', seq: 7, title: '图形的放大与缩小', pages: 'p21–24', minutes: 10,
    anim: 'unit-01/U1-07_图形的放大与缩小.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>按比放大或缩小</b>：按 n:1 放大，就是把各条边放大到原来的 n 倍；按 1:n 缩小，就是把各条边缩小到原来的 1/n。',
      '<b>变与不变</b>：放大或缩小前后，内角不变、形状不变，大小变了；对应边长和周长都按同一个比同时变化。',
    ],
    examples: [
      {
        no: '画一画', src: '方格纸上的长方形',
        q: '在方格纸上，一个长方形的长是 4 格、宽是 2 格。把它按 2:1 放大，长和宽各是多少格？如果把放大后的长方形再按 1:4 缩小，得到的长方形长和宽各是多少格？',
        sol: '4×2 = 8（格），2×2 = 4（格）；8×1/4 = 2（格），4×1/4 = 1（格）。<br>放大后长 8 格、宽 4 格；再缩小后长 2 格、宽 1 格。',
      },
    ],
    quiz: [
      { q: '在方格纸上，一个长方形的长是 6 格、宽是 4 格。把它按 1:2 缩小，缩小后的长方形的长和宽各是多少格？形状变了吗？', a: '6×1/2 = 3（格），4×1/2 = 2（格）。缩小后的长方形长 3 格、宽 2 格，形状不变，大小变了。' },
      { q: '一个直角三角形的两条直角边分别是 6 cm 和 8 cm，斜边是 10 cm。把它按 2:1 放大后，三条边分别是多少厘米？斜边是原来的几倍？', a: '6×2 = 12（cm），8×2 = 16（cm），10×2 = 20（cm）。三条边分别长 12 cm、16 cm、20 cm，斜边是原来的 2 倍。' },
    ],
  },
  {
    code: 'U1-08', unitId: '01', unitTitle: '比和比例关系', seq: 8, title: '用比和比例解决实际问题', pages: 'p25–32', minutes: 12,
    anim: 'unit-01/U1-08_用比和比例解决实际问题.html', keepSections: [1], hideIds: ['autoBtn'],
    fixText: [['例 1：水与浓浆', '例 5：水与浓浆']],
    must: [
      '<b>按比分配</b>：总份数 = 各部分份数之和；每份 = 总量 ÷ 总份数；某部分 = 每份 × 对应份数。',
      '<b>正比例应用（测影）</b>：同一时间、同一地点，物体高度与影长的比值一定，所以物体高度和影长成正比例。',
    ],
    examples: [
      {
        no: '教材例 6', src: '教材 p26 例 6',
        q: '小兰身高 1.5 m，她的影长是 2.7 m。同一时间、同一地点测得旗杆影长 27 m，旗杆大约有多高？',
        sol: '同一时间、同一地点，物体高度与影长的比值一定，所以高度和影长成正比例。<br>设旗杆高 a m：1.5/2.7 = a/27<br>1.5×27 = 2.7a，40.5 = 2.7a，a = 15。<br>答：旗杆大约高 15 m。',
      },
      {
        no: '练习五', src: '教材 p28 第 9 题',
        q: '用 120 cm 长的铁丝做一个长方体框架，长、宽、高的比是 3:2:1。长、宽、高分别是多少厘米？',
        sol: '长方体有 4 条长、4 条宽、4 条高，一组长、宽、高之和：120÷4 = 30（cm）。<br>总份数 3+2+1 = 6，每份 30÷6 = 5（cm）。<br>长 5×3 = 15（cm），宽 5×2 = 10（cm），高 5×1 = 5（cm）。<br>检验：(15+10+5)×4 = 120（cm），15:10:5 = 3:2:1。',
      },
    ],
    quiz: [
      { q: '把水和浓浆按 3:2 的比配制润喉茶，浓浆放了 100 mL，应加水多少毫升？', a: '浓浆占 2 份，2 份是 100 mL，1 份是 100÷2 = 50（mL）；水占 3 份，50×3 = 150（mL）。应加水 150 mL。' },
      { q: '周叔叔一家 4 口和李叔叔一家 5 口一起用餐，餐费一共 450 元。两家按人数分摊餐费，两家各应付多少元？', a: '总份数 4+5 = 9，每份 450÷9 = 50（元）；周家 50×4 = 200（元），李家 50×5 = 250（元）。' },
    ],
  },
  {
    code: 'U2-01', unitId: '02', unitTitle: '扇形统计图', seq: 1, title: '扇形统计图的认识与计算', pages: 'p40–48', minutes: 10,
    anim: 'unit-02/U2-01_扇形统计图的认识与计算.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>扇形统计图</b>：整个圆表示总数量（100%），各个扇形表示各部分数量占总数的百分比；扇形越大，所占百分比越大；所有百分比之和是 100%。',
      '<b>三个公式</b>：百分比 = 部分量 ÷ 总量 × 100%；部分量 = 总量 × 百分比；总量 = 部分量 ÷ 百分比。',
    ],
    examples: [
      {
        no: '做一做', src: '教材 p41',
        q: '牛奶里含有丰富的营养成分：水分 87%、蛋白质 3.3%、脂肪 4%、乳糖 5%、其他 0.7%。每天喝一袋 250 g 的牛奶，能补充蛋白质和脂肪各多少克？',
        sol: '蛋白质：250×3.3% = 8.25（g）；脂肪：250×4% = 10（g）。<br>答：能补充蛋白质 8.25 g，脂肪 10 g。',
      },
    ],
    quiz: [
      { q: '某班一次体育测试成绩中，不合格的有 2 人，不合格人数占全班人数的 5%。这个班共有多少人？', a: '总人数 = 2÷5% = 40（人）。答：这个班共有 40 人。' },
      { q: '一个扇形统计图中，A 占 32%，B 占 28%，其余是 C。C 占百分之几？', a: '1 - 32% - 28% = 40%。答：C 占 40%。' },
    ],
  },
  {
    code: 'U2-02', unitId: '02', unitTitle: '扇形统计图', seq: 2, title: '统计图的选择与整理复习', pages: 'p49–52', minutes: 10,
    anim: 'unit-02/U2-02_统计图的选择与整理复习.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>三种统计图</b>：条形统计图看数量多少，折线统计图看增减变化趋势，扇形统计图看部分与整体的百分比关系；选择时看数据特点和要回答的问题。',
    ],
    examples: [
      {
        no: '练习八', src: '教材 p51 第 2 题',
        q: '我国陆地领土面积约 960 万平方千米，山地占 33%、高原占 26%、盆地占 19%、平原占 12%、丘陵占 10%。各种地形的面积分别是多少万平方千米？合计多少？',
        sol: '山地 960×33% = 316.8（万平方千米）；高原 960×26% = 249.6（万平方千米）；盆地 960×19% = 182.4（万平方千米）；平原 960×12% = 115.2（万平方千米）；丘陵 960×10% = 96（万平方千米）。<br>合计 316.8+249.6+182.4+115.2+96 = 960（万平方千米）。',
      },
      {
        no: '练习八', src: '教材 p51 第 1 题',
        q: '空气主要成分的体积所占百分比：氮气 78%、氧气 21%、其他 1%。<br>（1）100 L 空气中含氧气多少升？（2）一间教室约 150 m³，合多少升？其中氧气大约有多少升？',
        sol: '（1）100×21% = 21（L）。<br>（2）150 m³ = 150000 L，150000×21% = 31500（L）。<br>答：100 L 空气中含氧气 21 L；150 m³ 合 150000 L，其中氧气大约有 31500 L。',
      },
    ],
    quiz: [
      { q: '要表示某地区一周内每天最高气温的变化情况，选择哪种统计图最合适？', a: '折线统计图最合适，因为折线统计图能直观表示数量的增减变化趋势。' },
      { q: '六（1）班有 40 名学生，平均每星期阅读 4～6 小时的有 15 人。要表示各阅读时间段人数占全班人数的百分比，选择哪种统计图最合适？这 15 人占全班的百分之几？', a: '扇形统计图最合适，因为要表示各部分人数与全班总人数的百分比关系。15÷40 = 37.5%。答：这 15 人占全班的 37.5%。' },
    ],
  },
  {
    code: 'U3-01', unitId: '03', unitTitle: '圆柱和圆锥', seq: 1, title: '圆柱的认识与表面积', pages: 'p53–58', minutes: 12,
    anim: 'unit-03/U3-01_圆柱的认识与表面积.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>圆柱的特征</b>：上、下两个底面是大小相同的圆，侧面是曲面；两个底面之间的距离叫作高，有无数条，长度都相等。',
      '<b>侧面展开</b>：沿高展开是长方形，长＝底面周长，宽＝高；S侧 = Ch = 2πrh = πdh。',
      '<b>表面积</b>：S表 = S侧 + 两个底面的面积 = 2πrh + 2πr²。',
    ],
    examples: [
      {
        no: '做一做', src: '教材 p56',
        q: '一个圆柱形茶叶筒的侧面贴着商标纸，圆柱底面半径是 5 cm，高是 20 cm。这张商标纸展开后是一个长方形，它的长和宽各是多少厘米？面积是多少？',
        sol: '长＝底面周长＝2×3.14×5＝31.4（cm），宽＝高＝20 cm。<br>面积＝31.4×20＝628（cm²）。<br>答：长是 31.4 cm，宽是 20 cm，面积是 628 cm²。',
      },
      {
        no: '教材例 1', src: '教材 p57',
        q: '一顶厨师帽近似圆柱形，高 30 cm，帽顶直径 20 cm。做这样一顶帽子大约要用多少平方厘米的面料？（得数保留整十数。）',
        sol: '侧面积：3.14×20×30＝1884（cm²）<br>帽顶面积：3.14×(20÷2)²＝314（cm²）<br>合计：1884＋314＝2198≈2200（cm²）<br>答：大约要用 2200 cm² 面料。（帽子只有 1 个底面；用料取近似数用“进一法”，2198 保留整十数进一为 2200。）',
      },
    ],
    quiz: [
      { q: '一个圆柱的底面半径是 2 cm，高是 5 cm，它的侧面积是多少平方厘米？', a: '2×3.14×2×5 = 62.8（cm²）。答：它的侧面积是 62.8 cm²。' },
      { q: '一个圆柱的底面直径是 4 dm，高是 6 dm，做一个有盖的圆柱形铁盒至少需要多少平方分米铁皮？', a: '底面周长：3.14×4 = 12.56（dm）；侧面积：12.56×6 = 75.36（dm²）；底面积：3.14×(4÷2)² = 12.56（dm²）；表面积：75.36 + 12.56×2 = 100.48（dm²）。答：至少需要 100.48 dm² 铁皮。' },
    ],
  },
  {
    code: 'U3-02', unitId: '03', unitTitle: '圆柱和圆锥', seq: 2, title: '圆柱的体积', pages: 'p60–62', minutes: 12,
    anim: 'unit-03/U3-02_圆柱的体积_3D样板.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>体积公式</b>：把圆柱的底面分成许多相等的扇形，切开拼成近似的长方体，底面积和高不变，所以 V = Sh = πr²h。',
      '<b>容积与单位</b>：容积从里面量；1 L = 1000 mL，1 mL = 1 cm³，1 L = 1 dm³。',
      '<b>瓶子倒置</b>：倒置后水的体积不变，无水部分变成规则圆柱；瓶子容积 = 有水部分体积 + 无水部分体积 = πr²×(正放水高 + 倒置空高)。',
    ],
    examples: [
      {
        no: '教材例 2', src: '教材 p61',
        q: '一个杯子的底面直径是 8 cm，高是 10 cm（从里面量）；一袋牛奶 240 mL。这个杯子能不能装下 2 袋这样的牛奶？',
        sol: '底面积：3.14×(8÷2)² = 3.14×16 = 50.24（cm²）<br>容积：50.24×10 = 502.4（cm³）= 502.4（mL）<br>2 袋牛奶：240×2 = 480（mL）<br>502.4 &gt; 480，答：这个杯子能装下 2 袋这样的牛奶。',
      },
      {
        no: '教材例 3', src: '教材 p62',
        q: '一个底面内直径是 8 cm 的瓶子里，水的高度是 7 cm；把瓶盖拧紧倒置放平，无水部分是圆柱形，高度是 18 cm。这个瓶子的容积是多少？',
        sol: '3.14×(8÷2)²×7 + 3.14×(8÷2)²×18<br>＝ 3.14×16×(7+18)<br>＝ 3.14×16×25<br>＝ 1256（cm³）＝ 1256（mL）<br>答：这个瓶子的容积是 1256 mL。（倒置后水的体积不变，18 cm 是无水部分的高，不是瓶子的总高。）',
      },
    ],
    quiz: [
      { q: '一个圆柱的底面积是 12.56 cm²，高是 5 cm，它的体积是多少立方厘米？', a: '12.56×5 = 62.8（cm³）。答：它的体积是 62.8 cm³。' },
      { q: '一个圆柱的底面半径是 2 dm，高是 6 dm，它的体积是多少立方分米？', a: '底面积：3.14×2² = 12.56（dm²）；体积：12.56×6 = 75.36（dm³）。答：它的体积是 75.36 dm³。' },
    ],
  },
  {
    code: 'U3-03', unitId: '03', unitTitle: '圆柱和圆锥', seq: 3, title: '圆锥的认识与体积', pages: 'p66–69', minutes: 12,
    anim: 'unit-03/U3-03_圆锥的认识与体积.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [
      '<b>圆锥的特征</b>：底面是一个圆，侧面是曲面；从圆锥的顶点到底面圆心的距离是圆锥的高，圆锥只有 1 条高。',
      '<b>体积公式</b>：等底、等高的圆柱和圆锥，圆锥装满后往圆柱里倒，正好倒 3 次装满。V圆锥 = 1/3 V圆柱 = 1/3 Sh = 1/3 πr²h。',
    ],
    examples: [
      {
        no: '教材例 1', src: '教材 p69',
        q: '一顶帐篷近似于圆锥形，它的底面直径是 6 m，高是 3 m。帐篷的占地面积是多少平方米？帐篷里面的空间有多大？',
        sol: '占地面积：3.14×(6÷2)² = 3.14×9 = 28.26（m²）<br>空间：1/3×28.26×3 = 28.26（m³）<br>答：帐篷的占地面积是 28.26 m²，里面的空间有 28.26 m³。',
      },
      {
        no: '做一做', src: '教材 p69',
        q: '一个用钢铸造而成的圆锥形铅锤，底面积是 12.56 cm²，高是 6 cm。每立方厘米钢的质量大约是 7.9 g，这个铅锤的质量大约是多少克？（得数保留整数。）',
        sol: 'V = 1/3×12.56×6 = 25.12（cm³）<br>质量：25.12×7.9 = 198.448 ≈ 198（g）<br>答：这个铅锤的质量大约是 198 g。',
      },
    ],
    quiz: [
      { q: '一个圆锥的底面半径是 2 cm，高是 9 cm，它的体积是多少立方厘米？', a: '底面积：3.14×2² = 12.56（cm²）；体积：1/3×12.56×9 = 37.68（cm³）。答：它的体积是 37.68 cm³。' },
      { q: '一个圆锥的底面积是 15 dm²，高是 6 dm，它的体积是多少立方分米？', a: '1/3×15×6 = 30（dm³）。答：它的体积是 30 dm³。' },
    ],
  },
  {
    code: 'U3-04', unitId: '03', unitTitle: '圆柱和圆锥', seq: 4, title: '圆柱和圆锥整理与复习', pages: 'p70–74', minutes: 12,
    anim: 'unit-03/U3-04_圆柱和圆锥整理与复习.html', keepSections: [1], hideIds: ['autoBtn'],
    must: [],
    examples: [
      {
        no: '例 1', src: '等底等高关系',
        q: '一个圆柱和一个圆锥等底等高，圆柱的体积是 48 dm³。圆锥的体积是多少立方分米？圆锥的体积比圆柱少多少立方分米？',
        sol: '圆锥体积：48÷3 = 16（dm³）<br>比圆柱少：48－16 = 32（dm³）<br>答：圆锥的体积是 16 dm³，比圆柱少 32 dm³。',
      },
      {
        no: '例 2', src: '柱锥组合体',
        q: '一个粮仓的下半部分是圆柱，上半部分是圆锥，底面直径是 4 m，圆柱高 2 m，圆锥高 1.5 m。这个粮仓的容积是多少立方米？如果每立方米稻谷重 650 kg，这个粮仓最多能装多少千克稻谷？',
        sol: '半径：4÷2 = 2（m）；底面积：3.14×2² = 12.56（m²）<br>圆柱体积：12.56×2 = 25.12（m³）<br>圆锥体积：1/3×12.56×1.5 = 6.28（m³）<br>容积：25.12+6.28 = 31.4（m³）<br>稻谷质量：31.4×650 = 20410（kg）<br>答：粮仓的容积是 31.4 m³，最多能装 20410 kg 稻谷。',
      },
    ],
    quiz: [
      { q: '一个圆柱的底面半径是 3 cm，高是 4 cm，它的表面积和体积各是多少？', a: 'S侧：2×3.14×3×4 = 75.36（cm²）；S底：3.14×3² = 28.26（cm²）；S表：75.36 + 28.26×2 = 131.88（cm²）；V：28.26×4 = 113.04（cm³）。答：表面积是 131.88 cm²，体积是 113.04 cm³。' },
      { q: '一个圆锥的底面积是 24 dm²，高是 5 dm，它的体积是多少立方分米？', a: '1/3×24×5 = 40（dm³）。答：它的体积是 40 dm³。' },
    ],
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EXTRA_CSS = `
  /* ===== 学习页外壳与合并区块（由 build_g6b_basic_learn.mjs 注入） ===== */
  [hidden] { display: none !important; }
  body { padding: 28px 20px 56px !important; background: #f7f8fb !important; }
  .wrap { max-width: 860px !important; }
  .card h2 .tag { display: none !important; }
  .crumb { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 14px; color: #6b7280; margin-bottom: 16px; font-weight: normal; }
  .crumb a { color: #6b7280; text-decoration: none; font-weight: normal; }
  .crumb a:hover { color: #4f8fd9; }
  .crumb .sep { color: #c3c9d4; }
  .page-head { text-align: left !important; margin: 0 0 20px !important; }
  .page-head h1 { font-size: 26px !important; letter-spacing: 0 !important; line-height: 1.3 !important; }
  .page-head p { color: #6b7280 !important; font-size: 14px !important; margin-top: 6px !important; }
  .card { padding: 22px 24px !important; margin-bottom: 16px !important; border-radius: 12px !important; background: #fff; border: 1px solid #e4e7ee; }
  .card h2 { font-size: 18px !important; margin-bottom: 14px !important; }

  .core-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 11px; }
  .core-list li { position: relative; padding-left: 16px; font-size: 15.5px; line-height: 1.85; }
  .core-list li::before { content: ""; position: absolute; left: 0; top: .72em; width: 5px; height: 5px; border-radius: 50%; background: #4f8fd9; }
  .core-list b { color: #2b2f38; }

  .example { border: 1px solid #e4e7ee; border-radius: 10px; padding: 14px 16px; background: #fff; margin-bottom: 12px; }
  .example .ex-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px; }
  .example .ex-no { font-weight: 700; font-size: 15px; color: #1d4ed8; }
  .example .ex-src { font-size: 12px; color: #6b7280; }
  .example .ex-q { margin: 0; font-size: 15px; line-height: 1.8; color: #2b2f38; }
  .example .ex-tip { margin: 8px 0 0; padding: 8px 10px; background: #fff7ed; border-radius: 6px; font-size: 13.5px; line-height: 1.7; color: #9a3412; }
  .example details { margin-top: 8px; }
  .example summary { cursor: pointer; color: #4f8fd9; font-weight: 600; font-size: 14px; user-select: none; width: fit-content; }
  .example .ex-sol { margin-top: 10px; padding: 10px 12px 10px 14px; background: #f7f9fc; border-left: 3px solid #93c5fd; border-radius: 6px; font-size: 15px; line-height: 1.85; color: #334155; }

  .sub-h { font-size: 15px; font-weight: 700; margin: 18px 0 10px; color: #2b2f38; }
  .quiz-item { margin-bottom: 10px; font-size: 15px; line-height: 1.85; }
  .quiz-item:last-child { margin-bottom: 0; }

  .learn-footer { text-align: center; color: #9aa2ae; font-size: 12.5px; margin: 8px 0 0; font-weight: normal; }
  .learn-footer a { color: #4f8fd9; text-decoration: none; }
`;

function buildLesson(l) {
  const animPath = path.join(SRC, '20_animations', l.anim);
  if (!fs.existsSync(animPath)) throw new Error('缺少动画：' + animPath);
  const raw = fs.readFileSync(animPath, 'utf8');

  const styles = (raw.match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).join('\n');
  const scripts = (raw.match(/<script[^>]*>[\s\S]*?<\/script>/g) || []).join('\n');
  const bodyMatch = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/);
  if (!styles || !bodyMatch) throw new Error('动画结构不符合预期：' + animPath);
  let body = bodyMatch[1];

  // 去掉原动画的脚本、header、footer（脚本单独放到页面末尾）
  body = body.replace(/<script[\s\S]*?<\/script>/g, '');
  body = body.replace(/<header[\s\S]*?<\/header>/, '');
  body = body.replace(/<footer[\s\S]*?<\/footer>/, '');
  for (const [from, to] of (l.fixText || [])) body = body.split(from).join(to);

  // 给 section 编号：保留 keepSections，其余加 hidden（留在 DOM 里保证原脚本不报错）
  let secIdx = 0;
  const keep = l.keepSections || [];
  body = body.replace(/<section\b[^>]*>[\s\S]*?<\/section>/g, (m) => {
    const i = secIdx++;
    return keep.includes(i) ? m : m.replace('<section', '<section hidden');
  });
  if (!secIdx) throw new Error('动画中没有 section：' + animPath);

  const unitNo = Number(l.unitId);
  const unitHref = `/g6b/basic/unit-${l.unitId}/`;

  const headerHtml = `
  <nav class="crumb">
    <a href="/g6b/basic/">← 六下基础课</a><span class="sep">/</span><a href="${unitHref}">第 ${unitNo} 单元 ${esc(l.unitTitle)}</a>
  </nav>
  <header class="page-head">
    <h1>${esc(l.title)}</h1>
    <p>第 ${l.seq} 课 · 教材 ${esc(l.pages)} · 约 ${l.minutes} 分钟</p>
  </header>`;

  const coreHtml = l.must.length ? `
  <section class="card" id="core">
    <h2>核心要点</h2>
    <ul class="core-list">
      ${l.must.map((t) => `<li>${t}</li>`).join('\n      ')}
    </ul>
  </section>` : '';

  const examplesHtml = l.examples.map((e) => `<div class="example">
        <div class="ex-head"><span class="ex-no">${esc(e.no)}</span>${e.src ? `<span class="ex-src">${esc(e.src)}</span>` : ''}</div>
        <p class="ex-q">${e.q}</p>
        ${e.tip ? `<p class="ex-tip">${e.tip}</p>` : ''}
        <details>
          <summary>看解答</summary>
          <div class="ex-sol">${e.sol}</div>
        </details>
      </div>`).join('\n      ');

  const quizHtml = (l.quiz || []).length
    ? `<h3 class="sub-h">练一练</h3>
      ${l.quiz.map((z) => `<div class="quiz-item">${z.q} <button class="ans-btn" onclick="showAns(this,'${z.a.replace(/'/g, "\\'")}')">显示答案</button><span class="answer"></span></div>`).join('\n      ')}`
    : '';

  const extraSections = `${coreHtml}

  <section class="card" id="example">
    <h2>例题与练一练</h2>
      ${examplesHtml}
      ${quizHtml}
  </section>

  <footer class="learn-footer">六年级下册数学 · 第 ${unitNo} 单元 ${esc(l.unitTitle)} · 第 ${l.seq} 课 ${esc(l.title)} · <a href="${unitHref}">返回单元目录</a></footer>`;

  // 在 .wrap 开头插入页头；在最后一个 </div> 前插入补充卡片和页脚
  const wrapOpen = '<div class="wrap">';
  const wi = body.indexOf(wrapOpen);
  if (wi < 0) throw new Error('动画中未找到 <div class="wrap">：' + animPath);
  body = body.slice(0, wi + wrapOpen.length) + headerHtml + body.slice(wi + wrapOpen.length);
  const lastClose = body.lastIndexOf('</div>');
  if (lastClose < 0) throw new Error('动画中未找到 .wrap 闭合标签：' + animPath);
  body = body.slice(0, lastClose) + extraSections + '\n' + body.slice(lastClose);

  // 隐藏指定的自动演示按钮与动画里与新结构重复的旧练习块（保留 DOM，脚本仍可访问）
  const hideList = [...(l.hideIds || []).map((id) => `#${id}`), ...(l.hideSelectors || [])];
  const hideCss = hideList.join(',');
  const extraCss = hideCss ? EXTRA_CSS + `\n  ${hideCss} { display: none !important; }` : EXTRA_CSS;

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(l.title)} · 学习｜六年级下册数学基础课</title>
<meta name="description" content="六年级下册数学第 ${unitNo} 单元第 ${l.seq} 课 ${esc(l.title)}（${esc(l.pages)}）：动手理解、核心要点、例题与练一练。">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${styles}
<style>${extraCss}</style>
</head>
<body>${body}
${scripts}
</body>
</html>`;

  const outDir = path.join(OUT, `unit-${l.unitId}`);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${l.code}_${l.title}.html`);
  fs.writeFileSync(outFile, html, 'utf8');
  console.log(`学习页已生成：${path.relative(ROOT, outFile)}（${html.length} 字节）`);
}

for (const l of LESSONS) buildLesson(l);
console.log(`完成：共生成 ${LESSONS.length} 个学习页 → ${path.relative(ROOT, OUT)}`);