// Auto-generated from 05_计量经济学公式原理与个人薄弱点复习手册_v1.0.md
// Run: node scripts/build_econometrics_data.mjs
window.ECONOMETRICS_REVIEW_DATA = {
  "meta": {
    "courseName": "计量经济学",
    "teacher": "孟勇刚",
    "updatedAt": "2026-12-31",
    "sourceFile": "05_计量经济学公式原理与个人薄弱点复习手册_v1.0",
    "totalItems": 33,
    "pointCount": 28,
    "compareCount": 5,
    "weakCount": 20,
    "starCount": 4,
    "formulaCount": 29
  },
  "items": [
    {
      "id": "econ-00",
      "code": "底层主线",
      "chapter": "底层主线与易混对比",
      "chapterShort": "主线与对比",
      "title": "统计学底层逻辑串联与三大分布速记",
      "category": "compare",
      "isWeak": false,
      "isStar": false,
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>概念</th><th>核心含义</th><th>公式或关键词</th></tr></thead><tbody><tr><td>总体参数</td><td>总体中的固定未知量，不随抽样改变</td><td>$\\beta_j,\\sigma^2$</td></tr><tr><td>估计量</td><td>根据随机样本构造的随机变量</td><td>$\\hat\\beta_j$</td></tr><tr><td>估计值</td><td>一次样本计算出的具体数值</td><td>$b_j$</td></tr><tr><td>无偏性</td><td>重复抽样的估计量期望等于真值，不代表每次都准确</td><td>$E(\\hat\\beta_j\\mid X)=\\beta_j$</td></tr><tr><td>一致性</td><td>样本扩大时，估计量依概率趋近真值</td><td>$\\hat\\beta_j\\overset p\\to\\beta_j$</td></tr><tr><td>有效性</td><td>在指定估计量类别中方差最小；BLUE限线性无偏类别</td><td>方差越小，重复抽样越稳定</td></tr><tr><td>误差方差</td><td>给定解释变量，个体随机扰动的离散程度</td><td>$\\sigma^2=Var(u_i\\mid X)$</td></tr><tr><td>估计量方差</td><td>重复抽样时系数估计的波动程度</td><td>$Var(\\hat\\beta_j\\mid X)$</td></tr><tr><td>标准误</td><td>估计量标准差的估计，衡量系数精度</td><td>$SE(b_j)=\\sqrt{\\widehat{Var}(\\hat\\beta_j)}$</td></tr><tr><td>回归标准误</td><td>残差方差估计的平方根，非系数标准误</td><td>$s=\\sqrt{RSS/(n-k)}$</td></tr><tr><td>自由度</td><td>独立信息数量；估计参数或施加线性约束消耗独立信息</td><td>残差自由度 $n-k$</td></tr><tr><td>抽样分布</td><td>假定模型和参数后，统计量在重复抽样中的分布</td><td>$t,F,\\chi^2$</td></tr><tr><td>显著性水平</td><td>原假设为真时允许的第一类错误概率上限</td><td>$\\alpha$</td></tr><tr><td>p值</td><td>假定原假设成立，出现当前或更极端检验统计量的概率</td><td>$p<\\alpha$ 拒绝</td></tr><tr><td>置信区间</td><td>重复抽样构造的区间按置信水平覆盖固定真值</td><td>$b_j\\pm t_c SE(b_j)$</td></tr></tbody></table></div><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">串联背诵</strong>：随机扰动 → 残差平方和 RSS → 估计误差方差 $s^2$ → 估计量方差 → 开方得系数标准误 → 将估计值与假设值的差标准化为 t → 依据抽样分布得到临界值或 p 值；多个限制联合检验用 F。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">三大分布速记</strong>：</p><ul class=\"point-sublist\"><li>t：标准正态与独立卡方构造的比值，误差方差未知时用于经典单个线性限制检验；对称，df增大趋近标准正态。</li><li>$\\chi^2$：独立标准正态平方和；非负、通常右偏；White LM 用其渐近分布。</li><li>F：两个独立卡方分别除以自由度后的比值；非负、通常右偏；用于经典多个线性限制的联合检验。</li><li>精确小样本 t/F 的经典分布需要相应正态、同方差、无相关及满秩等条件；稳健检验往往依赖渐近理论。</li></ul>",
      "weakNotes": []
    },
    {
      "id": "econ-01",
      "code": "考点1",
      "num": 1,
      "chapter": "第1章 引言",
      "chapterShort": "第1章 引言",
      "title": "计量经济学建模八步骤",
      "category": "point",
      "bodyHtml": "<ol class=\"econ-ol\"><li>陈述理论或假说；2. 建立理论的数学模型；3. 设定计量经济模型；4. 收集数据；5. 参数估计；6. 模型检验；7. 预测；8. 控制或制定政策。</li></ol><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">统计意义</strong>：数学模型描述理论关系；计量模型加入随机扰动，反映未明确列出的影响与随机波动。加入扰动项不保证遗漏因素与解释变量无关。</p><ul class=\"point-sublist\"><li>横截面：同一时点不同个体；时间序列：同一对象随时间变化；面板：同一组个体跨期跟踪；混合横截面：不同时点抽取不同个体。</li></ul>",
      "weakNotes": [
        "【个人重点 R2-E23、E01/E02】第二步是数学模型，第三步是计量经济模型，不叫参数模型；八步尚未独立完整复述。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-02",
      "code": "考点2",
      "num": 2,
      "chapter": "第2章 双变量回归",
      "chapterShort": "第2章 双变量回归",
      "title": "PRF 与 SRF",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\n\\underbrace{E(Y_i\\mid X_i)=\\beta_1+\\beta_2X_i}_{\\text{PRF}},\\qquad\nY_i=\\beta_1+\\beta_2X_i+u_i\n$$</div><div class=\"katex-block\">$$\n\\underbrace{\\hat Y_i=b_1+b_2X_i}_{\\text{SRF}},\\qquad\nY_i=\\hat Y_i+e_i\n$$</div><ul class=\"point-sublist\"><li>PRF 是总体条件均值关系，通常未知；SRF 是用样本估计的回归函数。</li><li>$u_i=Y_i-E(Y_i\\mid X_i)$ 通常不可观测；$e_i=Y_i-\\hat Y_i$ 可计算。不要将总体误差与样本残差混用。</li><li>偏回归系数：其他变量不变时，解释变量增加一单位对应条件均值的变化量；因果解释需额外识别条件。</li></ul>",
      "weakNotes": [
        "【个人重点 R2-E01、E03】PRF 不是用全体数据算出的回归结果。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-03",
      "code": "考点3",
      "num": 3,
      "chapter": "第2章 双变量回归",
      "chapterShort": "第2章 双变量回归",
      "title": "OLS 系数、方差及标准误",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">定义 $x_i=X_i-\\bar X,\\ y_i=Y_i-\\bar Y$（离均差，含截距双变量模型）。</p><div class=\"katex-block\">$$\n\\min_{b_1,b_2}\\sum e_i^2,\\qquad\nb_2=\\frac{\\sum x_iy_i}{\\sum x_i^2},\\qquad b_1=\\bar Y-b_2\\bar X\n$$</div><div class=\"katex-block\">$$\nb_2=\\frac{n\\sum X_iY_i-\\sum X_i\\sum Y_i}\n{n\\sum X_i^2-(\\sum X_i)^2}\n$$</div><div class=\"katex-block\">$$\ns^2=\\hat\\sigma^2=\\frac{RSS}{n-k},\\quad RSS=\\sum e_i^2,\\quad s=\\sqrt{s^2}\n$$</div><p class=\"econ-p\">含截距双变量 $k=2$；多元 $k$ 是待估参数总数（含截距，模型满秩）。</p><div class=\"katex-block\">$$\nVar(\\hat\\beta_2\\mid X)=\\frac{\\sigma^2}{\\sum x_i^2},\\qquad\nVar(\\hat\\beta_1\\mid X)=\\sigma^2\\left(\\frac1n+\\frac{\\bar X^2}{\\sum x_i^2}\\right)\n$$</div><p class=\"econ-p\">实际计算用 $s^2$ 替代 $\\sigma^2$ 得估计方差，再开方得 $SE(b_j)$。含义：误差波动越大，估计通常越不精确；解释变量自身变异越丰富，斜率越容易识别、方差越小（其他条件不变）。</p><p class=\"econ-p\">含截距 OLS 性质：</p><ul class=\"point-sublist\"><li>$\\sum e_i=0$，$\\sum X_ie_i=0$，$\\sum\\hat Y_ie_i=0$，$\\sum Y_ie_i=RSS$。</li><li>$\\bar Y=\\overline{\\hat Y}$，回归线通过均值点。</li><li>最小化的是残差平方和，并非残差和或绝对残差和；最小 RSS 不必为0。</li><li>不含截距时，第一条残差和为零及均值点性质不保证；相应正规方程仍成立。</li></ul>",
      "weakNotes": [
        "【个人重点 R2-E02、E09—E11、E22/E65】曾标反截距、斜率方差；方差不是标准误；$Y$ 与 $\\hat Y$ 不同；看到“误差方差无偏估计量”要立即联想到 $RSS/(n-k)$。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-04",
      "code": "考点4",
      "num": 4,
      "chapter": "第3章 统计推断",
      "chapterShort": "第3章 统计推断",
      "title": "古典基本假定与 BLUE",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">按课程口径整理，分组背诵：</p><ol class=\"econ-ol\"><li>模型对未知参数线性、正确设定；</li><li>给定解释变量，误差条件均值为零 $E(u\\mid X)=0$（传统固定设计记法见PPT）；</li><li>同方差 $Var(u_i\\mid X)=\\sigma^2$；</li><li>无误差相关 $Cov(u_i,u_j\\mid X)=0, i\\ne j$；</li><li>解释变量有足够变异，样本量足够；传统课件采用固定解释变量；</li><li>经典正态回归另假定误差联合正态，边际 $u_i\\sim N(0,\\sigma^2)$；</li><li>多元模型另强调无完全多重共线性（设计矩阵满列秩）。</li></ol><p class=\"econ-p\">条目划分可依老师PPT复述；不把上述分组当作另一套老师原文编号。统计意义：外生性保障无偏性；满秩保障唯一估计；同方差、无相关与其余高斯—马尔可夫条件保障 BLUE；正态性支持精确经典小样本推断，并非 BLUE 必要条件。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">考场表达</strong>：在高斯—马尔可夫假定下，OLS 是最佳线性无偏估计量，即在线性无偏估计量中具有最小方差（协方差矩阵意义）。</p>",
      "weakNotes": [
        "【个人重点 R2-E03、E23/E24】$N(0,1)$ 不等于一般误差分布；零协方差不等价于零条件均值；不完全共线性并不破坏 BLUE。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-05",
      "code": "考点5",
      "num": 5,
      "chapter": "第3章 统计推断",
      "chapterShort": "第3章 统计推断",
      "title": "t 检验",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\nH_0:\\beta_j=\\beta_{j,0},\\qquad\nt=\\frac{b_j-\\beta_{j,0}}{SE(b_j)},\\quad df=n-k\n$$</div><p class=\"econ-p\">t 表示估计值离假设值多少个标准误。在原假设及经典条件下服从 $t(n-k)$。非零假设必须减去假设值。单个线性限制也可用相应线性组合的标准误建立 t 检验。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>备择假设</th><th>拒绝区域（把 $t_c$ 写为正上尾临界值）</th></tr></thead><tbody><tr><td>$\\beta_j\\ne\\beta_{j,0}$</td><td>$</td><td>t</td><td>&gt;t_{\\alpha/2}$</td></tr><tr><td>$\\beta_j>\\beta_{j,0}$</td><td>$t>t_\\alpha$</td></tr><tr><td>$\\beta_j<\\beta_{j,0}$</td><td>$t<-t_\\alpha$</td></tr></tbody></table></div><p class=\"econ-p\">置信区间（双侧）：</p><div class=\"katex-block\">$$\nb_j\\pm t_{\\alpha/2,n-k}SE(b_j)\n$$</div><p class=\"econ-p\">假设值在区间之外则拒绝对应双侧原假设。区间反映估计不确定性，不是说已实现区间有95%概率包含固定真值。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-06",
      "code": "考点6",
      "num": 6,
      "chapter": "第3章 统计推断",
      "chapterShort": "第3章 统计推断",
      "title": "p 值法与 2t 经验法则",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\np_{two}=2P(T\\ge |t_{obs}|\\mid H_0)\n$$</div><ul class=\"point-sublist\"><li>同方向单侧 p = 双侧 p/2；反方向单侧 p = 1−双侧 p/2。</li><li>例如 t=−2.5、双侧 p=.02，则左侧=.01，右侧=.99。</li><li>p&lt;α 拒绝，p&gt;α 不拒绝；恰等边界按题目约定统一。p 不是原假设为真的概率；不拒绝不代表证明真实。</li><li>5%双侧、大自由度下 $|t|\\gtrsim2$ 是近似经验法则，临界附近查表或用准确 p 值。</li><li>显著性水平变化只改变拒绝标准，不改变既定样本下 t 值和 p 值。</li></ul>",
      "weakNotes": [
        "【个人重点 R2-E04、E30】曾把左右单侧 p 都除以2；曾将 p 误读为原假设成立的概率。这是高优先背诵项。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-07",
      "code": "考点7",
      "num": 7,
      "chapter": "第4章 多元回归",
      "chapterShort": "第4章 多元回归",
      "title": "平方和分解与 R²",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">含截距 OLS、同一样本、TSS&gt;0：</p><div class=\"katex-block\">$$\nTSS=\\sum(Y_i-\\bar Y)^2,\\quad ESS=\\sum(\\hat Y_i-\\bar Y)^2,\\quad RSS=\\sum e_i^2\n$$</div><div class=\"katex-block\">$$\nTSS=ESS+RSS,\\qquad R^2=\\frac{ESS}{TSS}=1-\\frac{RSS}{TSS}\n$$</div><p class=\"econ-p\">$R^2$ 是被解释变量样本总变异中由拟合值解释的比例，不是因果贡献、模型正确概率或参数显著性。含截距简单回归 $R^2=r_{XY}^2$。同Y、同样本下，嵌套OLS加变量时 RSS 不增，普通 $R^2$ 不降（不一定严格增大）。</p><p class=\"econ-p\">样本标准差 $s_Y$ 给定时 $TSS=(n-1)s_Y^2$，不是 $n-k$。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-08",
      "code": "考点8",
      "num": 8,
      "chapter": "第4章 多元回归",
      "chapterShort": "第4章 多元回归",
      "title": "调整 R²",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\n\\bar R^2=1-(1-R^2)\\frac{n-1}{n-k}=1-\\frac{RSS/(n-k)}{TSS/(n-1)}\n$$</div><p class=\"econ-p\">统计意义：比较残差均方与总变异均方，给新增参数带来的自由度损失设置惩罚。可为负；不保证增加变量后上升。同样本、同Y且仅新增一个解释变量、经典OLS标准误时，$|t|>1$ 对应调整R²上升，等于1不变，小于1下降。这不是5%显著性检验。</p>",
      "weakNotes": [
        "【个人重点 R2-E05、E52/E56/E60】n=33、两个X及截距、R²=.8时，k=3，df=30，调整 R²=.7867；曾错误算.7935。高拟合度不能证明模型正确。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-09",
      "code": "考点9",
      "num": 9,
      "chapter": "第4章 多元回归",
      "chapterShort": "第4章 多元回归",
      "title": "总体 F 和受约束 F（★）",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">总体 F（含截距）：</p><div class=\"katex-block\">$$\nH_0:\\beta_2=\\cdots=\\beta_k=0,\\quad H_1:\\text{至少一个斜率非零}\n$$</div><div class=\"katex-block\">$$\nF=\\frac{ESS/(k-1)}{RSS/(n-k)}\n=\\frac{R^2}{1-R^2}\\frac{n-k}{k-1}\\sim F(k-1,n-k)\\quad(H_0)\n$$</div><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">统计意义</strong>：分子是每个斜率对应的模型解释均方，分母是误差均方。原假设为真时两者期望均为 $\\sigma^2$；若 F 足够大，说明解释能力相对随机噪声显著。须与临界值或p比较，不是 F&gt;1 就拒绝。整体显著不代表每个 t 都显著。</p><p class=\"econ-p\">受约束 F：</p><div class=\"katex-block\">$$\nF=\\frac{(RSS_R-RSS_U)/q}{RSS_U/(n-k_U)}\\sim F(q,n-k_U)\\quad(H_0)\n$$</div><div class=\"katex-block\">$$\nF=\\frac{(R_U^2-R_R^2)/q}{(1-R_U^2)/(n-k_U)}\n$$</div><p class=\"econ-p\">第二式要求同Y、同样本及相同 TSS 口径。R 为受约束，U 为无约束；$q=k_U-k_R$ 是独立限制数（满秩情况下）。无约束模型残差自由度用于分母。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>限制</th><th>q</th></tr></thead><tbody><tr><td>$\\beta_2=\\beta_3=0$</td><td>2</td></tr><tr><td>$\\beta_2=\\beta_3$</td><td>1</td></tr><tr><td>$\\beta_2=\\beta_3=\\beta_4$</td><td>2</td></tr><tr><td>$\\beta_2+\\beta_3+\\beta_4=1$</td><td>1</td></tr></tbody></table></div><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">背诵结论</strong>：限制成立时，限制导致的拟合损失不应显著超过误差波动。拒绝则限制整体不获数据支持；不拒绝仅表示证据不足。总体F是仅保留截距的特殊受限F；同一单独线性限制且方差口径一致时 $F=t^2$。</p>",
      "weakNotes": [
        "【个人重点 R2-E06、E59/E61/E67】曾把三参数之和为1计作两个或多个限制；曾用不同因变量的 R²直接比较；受限F数值能算，仍需背会构造原理。"
      ],
      "isWeak": true,
      "isStar": true
    },
    {
      "id": "econ-10",
      "code": "考点10",
      "num": 10,
      "chapter": "第5章 函数形式",
      "chapterShort": "第5章 函数形式",
      "title": "四种模型参数解释",
      "category": "point",
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>模型</th><th>斜率 $\\beta$ 的解释（其他条件不变）</th></tr></thead><tbody><tr><td>$Y=a+\\beta X+u$</td><td>X增加1单位，Y条件均值增加β单位</td></tr><tr><td>$\\ln Y=a+\\beta X+u$</td><td>X增加1单位，Y约变化100β%；对数预测转回比例为 $e^\\beta-1$</td></tr><tr><td>$Y=a+\\beta\\ln X+u$</td><td>X增加1%，Y约变化β/100单位</td></tr><tr><td>$\\ln Y=a+\\beta\\ln X+u$</td><td>X增加1%，Y约变化β%，β是弹性</td></tr></tbody></table></div><p class=\"econ-p\">弹性 $\\varepsilon=(\\partial Y/\\partial X)(X/Y)$。对数模型要求相应变量为正；有限变化的百分数通常为近似；对数回归的原尺度算术条件均值解释需要额外条件。</p>",
      "weakNotes": [
        "【个人表现】第二轮四种解释独立正确。仍注意单位与百分数、变化方向、对数变量拟合度不可直接与水平变量比较。"
      ],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-11",
      "code": "考点11",
      "num": 11,
      "chapter": "第5章 函数形式",
      "chapterShort": "第5章 函数形式",
      "title": "过原点模型",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\nY_i=\\beta X_i+u_i,\\qquad b=\\frac{\\sum X_iY_i}{\\sum X_i^2},\\qquad s^2=RSS/(n-1)\n$$</div><ul class=\"point-sublist\"><li>用原始值，不是离均差；含一个待估斜率，k=1。</li><li>残差和不一定为0，不一定经过均值点；通常中心化 TSS 分解不保证成立。</li><li>中心化 $R^2=1-RSS/TSS$ 可能为负；软件可能报告非中心化 R²，不能和含截距的普通 R²直接比较。</li><li>仅在理论支持 X=0 时 Y 的条件均值为0时考虑零截距。不能因为截距不显著就机械删除。</li></ul>",
      "weakNotes": [
        "【R2-E07】第二轮自述忘记，四道判断由导师给出，无独立作答证据。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-12",
      "code": "考点12",
      "num": 12,
      "chapter": "第6章 虚拟变量",
      "chapterShort": "第6章 虚拟变量",
      "title": "虚拟变量设定、交互项、Chow 检验",
      "category": "point",
      "bodyHtml": "<h4 class=\"econ-subhead\">12.1 四类模型</h4><p class=\"econ-p\">设 D=0 为基准组，D=1 为比较组。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>截距/斜率</th><th>总体模型</th></tr></thead><tbody><tr><td>相同/相同</td><td>$Y=\\beta_1+\\beta_2X+u$</td></tr><tr><td>不同/相同</td><td>$Y=\\beta_1+\\beta_2X+\\alpha D+u$</td></tr><tr><td>相同/不同</td><td>$Y=\\beta_1+\\beta_2X+\\delta DX+u$</td></tr><tr><td>不同/不同</td><td>$Y=\\beta_1+\\beta_2X+\\alpha D+\\delta DX+u$</td></tr></tbody></table></div><p class=\"econ-p\">最后一个模型的两组条件均值：</p><div class=\"katex-block\">$$\nD=0:\\ \\beta_1+\\beta_2X;\\qquad D=1:\\ (\\beta_1+\\alpha)+(\\beta_2+\\delta)X\n$$</div><ul class=\"point-sublist\"><li>$\\alpha$ 是 X=0 时的条件均值差；$\\delta$ 是边际效应（斜率）差；给定 X=x 的组间差为 $\\alpha+\\delta x$。</li><li>D 的回归系数不自动等同因果效应。</li><li>含截距的 m 个互斥类别只放 m−1 个虚拟变量；全放则虚拟变量之和恒等于1，造成完全共线性。</li></ul><h4 class=\"econ-subhead\">12.2 多个定性变量</h4><p class=\"econ-p\">性别 F（女=1）、硕士 M、博士 P（本科基准，M/P互斥），共同斜率但六组截距可不同：</p><div class=\"katex-block\">$$\nY=\\beta_1+\\beta_2X+aF+bM+cP+dFM+fFP+u\n$$</div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>组合</th><th>截距</th></tr></thead><tbody><tr><td>男本科</td><td>$\\beta_1$</td></tr><tr><td>女本科</td><td>$\\beta_1+a$</td></tr><tr><td>男硕士</td><td>$\\beta_1+b$</td></tr><tr><td>女硕士</td><td>$\\beta_1+a+b+d$</td></tr><tr><td>男博士</td><td>$\\beta_1+c$</td></tr><tr><td>女博士</td><td>$\\beta_1+a+c+f$</td></tr></tbody></table></div><p class=\"econ-p\">MP 恒为0，不放入模型；FMP也恒为0。若题意允许组别斜率不同，可对组别指示量再与X交互。累计编码（硕士及以上、博士）含义不同，不与互斥编码混用。</p><h4 class=\"econ-subhead\">12.3 Chow：结构变化检验</h4><p class=\"econ-p\">对于两个组且各有截距及一个斜率：</p><div class=\"katex-block\">$$\nH_0:\\alpha=\\delta=0,\\quad H_1:\\text{至少一个系数非零}\n$$</div><p class=\"econ-p\">受限：合并估计共同截距/斜率；无约束：含D、DX全模型，或分组估计。设每组有 p 个待估参数（含截距），样本分别 $n_1,n_2$：</p><div class=\"katex-block\">$$\nRSS_U=RSS_1+RSS_2,\\qquad\nF=\\frac{[RSS_R-(RSS_1+RSS_2)]/p}{(RSS_1+RSS_2)/(n_1+n_2-2p)}\n$$</div><p class=\"econ-p\">df 为 $(p,n_1+n_2-2p)$。一般仅检验部分结构参数时按独立约束数 q 和无约束参数数 $k_U$ 使用受限F。</p><p class=\"econ-p\">经典 Chow 要求共同误差方差、适当外生性等经典条件，同一因变量口径及满秩。拒绝 $H_0$ 表示存在结构变化的统计证据；不能推出每个截距/斜率变化都显著或因果成立。</p>",
      "weakNotes": [
        "【个人重点 R2-E08—10】基础四种模型正确，但常漏u、把截距差当任意X时的组差；性别×学历多放了恒零交互 MP。",
        "【个人重点 R2-E11】曾把H0写D=0，而不是交互系数为0；漏全模型，得到F=11.5及df(2,46)正确，却把拒绝解释为无结构变化。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-13",
      "code": "考点13",
      "num": 13,
      "chapter": "第8章 多重共线性",
      "chapterShort": "第8章 多重共线性",
      "title": "定义、原因、后果、诊断及补救",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">完全共线性：解释变量存在精确线性关系，无法唯一估计全部系数。不完全共线性：近似线性相关，仍可估计。</p><p class=\"econ-p\">原因：经济变量共同趋势、样本范围狭窄、重复指标、虚拟变量陷阱等。</p><div class=\"katex-block\">$$\nVIF_j=\\frac1{1-R_j^2},\\qquad\nVar(\\hat\\beta_j\\mid X)=\\frac{\\sigma^2}{\\sum(X_{ji}-\\bar X_j)^2(1-R_j^2)}\n$$</div><p class=\"econ-p\">$R_j^2$ 来自用 $X_j$ 对其他解释变量回归的辅助回归，不是原模型R²；VIF衡量方差膨胀倍数。VIF&gt;10是常见经验线，不是正式检验临界值。辅助F可以检验辅助模型斜率联合为零，但显著相关不等于严重共线性。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">论述背诵（其他经典条件成立）</strong>：</p><ol class=\"econ-ol\"><li>严重不完全共线性下OLS仍线性无偏、仍BLUE。</li><li>相关解释变量导致估计量方差相对膨胀，SE增大、区间变宽。</li><li>t检验力可能降低，整体F显著而个别t不显著可以并存，并非必然。</li><li>系数估计对样本和设定变化敏感，难以精确分离变量独立影响。</li><li>完全共线性则不具唯一OLS参数解。</li></ol><p class=\"econ-p\">补救：增加有独立变异的数据、依据理论处理冗余变量、合理变换或引入有效先验约束；不可只因t不显著就删除理论必要变量。</p>",
      "weakNotes": [
        "【R2-E12、E80/E81】曾将整体F显著个别t不显著写成必然，遗漏系数不稳定与区间；辅助回归F曾不会；不能把严重不完全共线性与异方差同样判为失去BLUE。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-14",
      "code": "考点14",
      "num": 14,
      "chapter": "第9章 异方差",
      "chapterShort": "第9章 异方差",
      "title": "定义",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\nVar(u_i\\mid X)=\\sigma^2 f(X_i),\\quad f(X_i)>0\\text{且不恒定}\n$$</div><p class=\"econ-p\">区别：同方差是波动幅度相同，不是没有随机波动；异方差常表现为残差散点图的漏斗形。横截面常见但非横截面专属。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-15",
      "code": "考点15",
      "num": 15,
      "chapter": "第9章 异方差",
      "chapterShort": "第9章 异方差",
      "title": "原因、后果与案例论述",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">例：收入与教育回归，高学历人群的职业、能力回报与收入差异可能更大，未观测因素导致的条件离散程度随教育增加而变化。遗漏变量本身并不必然导致异方差；若与解释变量相关，还可能引起遗漏变量偏误（违反外生性）。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">考场五点（其他必要条件成立）</strong>：OLS线性无偏，适当条件下一致；通常失去有效性；传统方差估计一般有偏；普通SE、t/F及置信区间不可靠；常规预测方差与预测区间不可靠。不能断言估计量真实方差必然增大。</p>",
      "weakNotes": [
        "【R2-E13、E83/E84】曾把有波动等同异方差、将遗漏因素必然导致异方差、遗漏无偏性和预测后果。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-16",
      "code": "考点16",
      "num": 16,
      "chapter": "第9章 异方差",
      "chapterShort": "第9章 异方差",
      "title": "Park / Glejser / White 三大检验",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">统一步骤：原模型OLS → 得残差e → 设定辅助回归 → 检验辅助方程相关系数是否为零 → 给异方差证据结论。</p><h4 class=\"econ-subhead\">Park</h4><div class=\"katex-block\">$$\n\\ln(e_i^2)=a+\\gamma\\ln X_i+v_i\\quad(X_i>0,e_i\\ne0)\n$$</div><p class=\"econ-p\">多元扩展可写 $\\ln e_i^2=a+\\sum_j\\gamma_j\\ln X_{ji}+v_i$（满足定义域）。单项 t 检验 $\\gamma_j=0$；联合 F 检验全部相关斜率为0。若显著，说明在设定的形式下有方差随X变化的证据；正斜率表示方差随X增大趋势，负则相反。</p><h4 class=\"econ-subhead\">Glejser</h4><div class=\"katex-block\">$$\n|e_i|=a+\\gamma g(X_i)+v_i\n$$</div><p class=\"econ-p\">$g(X)$ 可取 $X,\\sqrt X,1/X,1/\\sqrt X$ 等允许形式；多元可放多个适当函数。用单项t或联合F检验相关斜率为0。正斜率表示 $g(X)$ 增大与绝对残差增大有关，若g为递减函数则不能机械说随X增大。</p><h4 class=\"econ-subhead\">White</h4><p class=\"econ-p\">两解释变量例：</p><div class=\"katex-block\">$$\ne_i^2=a+\\gamma_1X_{1i}+\\gamma_2X_{2i}+\\gamma_3X_{1i}^2+\\gamma_4X_{2i}^2+\\gamma_5X_{1i}X_{2i}+v_i\n$$</div><div class=\"katex-block\">$$\nH_0:\\gamma_1=\\cdots=\\gamma_m=0,\\quad H_1:\\text{至少一个非零}\n$$</div><div class=\"katex-block\">$$\nLM=nR_{aux}^2\\overset a\\sim\\chi^2(m),\\qquad\nF=\\frac{R_{aux}^2/m}{(1-R_{aux}^2)/(n-m-1)}\n$$</div><p class=\"econ-p\">辅助F常用参考自由度 $(m,n-m-1)$；辅助推断有效性依赖相应条件，LM为渐近检验。m 是辅助回归有效斜率数，不含截距，不重复计平方项与交叉项；常规全部二次项无冗余时：</p><div class=\"katex-block\">$$\nm=p+p+\\binom p2=\\frac{p(p+3)}2\n$$</div><p class=\"econ-p\">原X数 p=1/2/3/4 时 m=2/5/9/14；虚拟变量平方等冗余须去掉。</p><p class=\"econ-p\">拒绝结论：存在异方差或相关设定问题的证据；不拒绝仅表示证据不足，不能证明同方差。White检验也可能反映模型设定错误。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>检验</th><th>因变量</th><th>预设方差相关形式</th><th>判定</th></tr></thead><tbody><tr><td>Park</td><td>$\\ln e^2$</td><td>选对数等特定形式</td><td>t / 联合F</td></tr><tr><td>Glejser</td><td>$</td><td>e</td><td>$</td><td>选函数形式</td><td>t / 联合F</td></tr><tr><td>White</td><td>$e^2$</td><td>不预设具体方差函数</td><td>LM / 辅助F</td></tr></tbody></table></div><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">统计意义</strong>：若残差幅度与X存在系统关系，误差的条件方差可能不是常数。辅助 t 检验某项斜率，辅助 F 检验这些斜率是否联合为零，而非检验原Y模型是否整体显著。</p>",
      "weakNotes": [
        "【R2-E14/E15、E85】曾在Park中不会解释辅助F；White曾漏扰动项，混淆实际F和临界值、m自由度不稳定。第二轮White数值计算已正确但仍需新题。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-17",
      "code": "考点17",
      "num": 17,
      "chapter": "第9章 异方差",
      "chapterShort": "第9章 异方差",
      "title": "WLS 权重与 BLUE",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\nVar(u_i\\mid X)=\\sigma^2 f_i,\\quad\nw_i=1/f_i,\\qquad\n\\min_b\\sum_i w_ie_i^2\n$$</div><p class=\"econ-p\">将原模型所有项（包括截距）同除以 $\\sqrt{f_i}$，即乘以 $\\sqrt{w_i}$。</p><div class=\"katex-block\">$$\n\\frac{Y_i}{\\sqrt{f_i}}=\\frac{\\beta_1}{\\sqrt{f_i}}+\\sum_j\\beta_j\\frac{X_{ji}}{\\sqrt{f_i}}+\\frac{u_i}{\\sqrt{f_i}},\n\\qquad Var(u_i/\\sqrt{f_i}\\mid X)=\\sigma^2\n$$</div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>方差结构</th><th>平方和权重 w</th><th>方程除数</th></tr></thead><tbody><tr><td>$\\sigma^2X^2$</td><td>$1/X^2$</td><td>$</td><td>X</td><td>$（正X时X）</td></tr><tr><td>$\\sigma^2X$，X&gt;0</td><td>$1/X$</td><td>$\\sqrt X$</td></tr><tr><td>$\\sigma^2X^4$</td><td>$1/X^4$</td><td>$X^2$</td></tr><tr><td>$\\sigma^2[E(Y\\mid X)]^2$</td><td>倒数平方</td><td>条件均值绝对值（实际可用非零拟合值近似）</td></tr></tbody></table></div><p class=\"econ-p\">统计意义：误差方差越大的观测，其信息精度越低，权重越小。若误差方差比例正确已知、无相关及其他GM条件成立，WLS是BLUE；用样本估计结构是FGLS，不保证有限样本BLUE。</p>",
      "weakNotes": [
        "【R2-E16、E86—E88】第一轮权重与除数反复混淆，第二轮变换、同方差证明已独立正确，但为何获得BLUE仍不会。不要误称稳健标准误恢复BLUE。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-18",
      "code": "考点18",
      "num": 18,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "辨析异方差与自相关",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">异方差看不同观测的条件方差是否相同；自相关看不同期扰动是否相关：</p><div class=\"katex-block\">$$\nCov(u_t,u_s\\mid X)\\ne0\\quad(t\\ne s),\\qquad u_t=\\rho u_{t-1}+v_t\\quad\\text{（AR(1)）}\n$$</div><p class=\"econ-p\">平稳AR(1)通常 $|\\rho|<1$，创新 $v_t$ 零均值、同方差且无序列相关。正负相关是统计关系，不由两个残差同号就判定。残差图中持续同号/交替仅是诊断线索。原因包括惯性、滞后反应、模型遗漏与设定错误等。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-19",
      "code": "考点19",
      "num": 19,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "自相关后果",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">其他必要条件（尤其严格外生性）成立时：</p><ul class=\"point-sublist\"><li>OLS仍线性无偏，适当条件下仍一致；</li><li>通常失去有效性；</li><li>传统方差估计、SE、t/F及置信区间不可靠；</li><li>预测方差及预测区间不可靠，不必增大；</li><li>正自相关常可能低估常规SE，但非必然。</li></ul>",
      "weakNotes": [
        "【个人重点 R2-E17、E94】曾写预测方差/区间必然变大。不要混淆真实方差、方差估计是否有偏和SE方向。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-20",
      "code": "考点20",
      "num": 20,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "Durbin–Watson 检验",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\nd=\\frac{\\sum_{t=2}^n(e_t-e_{t-1})^2}{\\sum_{t=1}^n e_t^2}\\approx2(1-\\hat\\rho),\\quad 0\\le d\\le4\n$$</div><p class=\"econ-p\">统计意义：连续残差接近时分子小（可能正相关）；连续残差反向时分子大（可能负相关）。$H_0:\\rho=0$，双方向判别按题目给定临界值及显著性口径。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>d 所处区间</th><th>结论</th></tr></thead><tbody><tr><td>0 至 $d_L$ 之前</td><td>正自相关证据</td></tr><tr><td>$d_L$ 至 $d_U$</td><td>不确定</td></tr><tr><td>$d_U$ 之后至 $4-d_U$ 之前</td><td>不拒绝无一阶自相关</td></tr><tr><td>$4-d_U$ 至 $4-d_L$</td><td>不确定</td></tr><tr><td>$4-d_L$ 之后至4</td><td>负自相关证据</td></tr></tbody></table></div><p class=\"econ-p\">端点按课件/题目约定。DW查表用样本量、解释变量数（不含截距）及显著性口径。d≈2仅提示无一阶相关，不能替代正式检验。</p>",
      "weakNotes": [
        "【R2-E18】曾把右界 4−1.65 写2.65（应2.35）。先写六个端点，再判断位置。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-21",
      "code": "考点21",
      "num": 21,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "DW 五个适用条件（背诵）",
      "category": "point",
      "bodyHtml": "<ol class=\"econ-ol\"><li>含截距；2. 解释变量非随机（固定设计的传统PPT口径）；3. 误差过程为AR(1)；4. 无滞后被解释变量作为解释变量；5. 时间序列观测无中间缺失且正确排序。</li></ol>",
      "weakNotes": [
        "【R69/R2-E18】尚未无提示完整复述，不因听懂而视为已掌握。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-22",
      "code": "考点22",
      "num": 22,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "DW 法估计自相关系数",
      "category": "point",
      "bodyHtml": "<div class=\"katex-block\">$$\n\\hat\\rho\\approx1-\\frac d2\n$$</div><p class=\"econ-p\">例 d=.6，ρ估计=.70。是近似，不等价于下面残差法；两结果不必完全相同。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-23",
      "code": "考点23",
      "num": 23,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "★ 残差估计法及广义差分",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">步骤：</p><ol class=\"econ-ol\"><li>原总体模型用 OLS 得残差 $e_t$。</li><li>用 $e_t=\\rho e_{t-1}+v_t$（课程无截距辅助回归）估计：</li></ol><div class=\"katex-block\">$$\n\\hat\\rho=\\frac{\\sum_{t=2}^n e_te_{t-1}}{\\sum_{t=2}^n e_{t-1}^2}\n$$</div><ol class=\"econ-ol\"><li>根据估计ρ，对原模型所有变量广义差分，再估计变换后的模型。</li></ol><div class=\"katex-block\">$$\nY_t-\\rho Y_{t-1}=\\beta_1(1-\\rho)+\\sum_j\\beta_j(X_{jt}-\\rho X_{j,t-1})+v_t\n$$</div><p class=\"econ-p\">统计意义：正确已知ρ时，$u_t-\\rho u_{t-1}=v_t$ 消除设定中的AR(1)误差相关；若用估计ρ，则仅近似，属于FGLS。变换后必须重新估计，而非沿用旧OLS系数。保留样本上相应条件成立时可获BLUE；完整样本精确GLS可能需要首期特殊变换（考试不展开）。</p>",
      "weakNotes": [
        "【个人重点 R2-E19、E91】简单两方法计算独立正确，综合题却混用，曾用残差ρ反推DW代替独立计算并误判负相关；广义差分曾漏第二个解释变量。最后检查Y、每个X、截距和扰动全部处理。"
      ],
      "isWeak": true,
      "isStar": true
    },
    {
      "id": "econ-24",
      "code": "考点24",
      "num": 24,
      "chapter": "第10章 自相关",
      "chapterShort": "第10章 自相关",
      "title": "!! 修正的是总体；估计与推断两类修正",
      "category": "point",
      "bodyHtml": "<ul class=\"point-sublist\"><li>WLS/GLS 的目标是按真实总体误差结构变换模型，使变换后满足相应GM条件；样本残差用于诊断与估计未知结构，不是将个别残差人为调平。</li><li>White/HC稳健标准误改估计量协方差的估计，不改OLS系数；适当大样本条件下对异方差稳健。</li><li>Newey-West/HAC对异方差及序列相关稳健（需相应渐近、依赖与带宽条件）；同样不改原OLS系数。</li><li>稳健SE不会消除原误差结构、修正内生性或自动恢复BLUE。</li></ul>",
      "weakNotes": [
        "【R2-E16/E19/E92、E87】这是反复错误的跨章节概念。"
      ],
      "isWeak": true,
      "isStar": true
    },
    {
      "id": "econ-25",
      "code": "考点25",
      "num": 25,
      "chapter": "第11章 联立方程",
      "chapterShort": "第11章 联立方程",
      "title": "变量分类与结构式、简约式",
      "category": "point",
      "bodyHtml": "<ul class=\"point-sublist\"><li>内生：在系统内当期共同决定；外生：来自系统外且满足相应外生性条件；前定：当期外生与满足前定性条件的滞后变量。</li><li>结构式：直接描述行为或关系，右侧可能含当期内生变量。</li><li>简约式：每个当期内生变量单独表达为系统前定变量、参数及扰动的函数，右侧不再含当期内生变量。</li><li>恒等式的系数已知，通常无需估计或识别。</li></ul>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-26",
      "code": "考点26",
      "num": 26,
      "chapter": "第11章 联立方程",
      "chapterShort": "第11章 联立方程",
      "title": "联立性偏误",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">例 $C=a+bY+u,\\ Y=C+I$，消元得：</p><div class=\"katex-block\">$$\nY=\\frac{a+I+u}{1-b}\n$$</div><p class=\"econ-p\">（其中 $b\\ne1$，I外生。）因此 $Cov(Y,u)=Var(u)/(1-b)\\ne0$（非退化），解释变量与结构扰动相关。直接OLS一般有偏且不一致。关键是违反外生性，不是单纯因为变量数量多。</p>",
      "weakNotes": [
        "【R2-E20、CH11-R03】第二轮简约式会推，但偏误的性质及其含义自述不会。"
      ],
      "isWeak": true,
      "isStar": false
    },
    {
      "id": "econ-27",
      "code": "考点27",
      "num": 27,
      "chapter": "第11章 联立方程",
      "chapterShort": "第11章 联立方程",
      "title": "识别、ILS、IV、★ 2SLS",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">识别</strong>是能否由简约式参数唯一恢复目标结构式参数。按老师PPT口径：</p><ul class=\"point-sublist\"><li>m=全系统内生变量数（整个系统固定）。</li><li>k=目标方程缺失的系统变量数，数当前方程出现的不同变量时包括左侧，不数截距、参数、扰动。</li><li>另一记号：系统变量总数 K，目标方程包含变量数 M（含左侧），则 k=K−M。</li></ul><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>阶条件</th><th>结论（等/大仍须秩条件）</th></tr></thead><tbody><tr><td>k &lt; m−1</td><td>不可识别</td></tr><tr><td>k = m−1</td><td>满足恰好识别的阶条件</td></tr><tr><td>k &gt; m−1</td><td>满足过度识别的阶条件</td></tr></tbody></table></div><p class=\"econ-p\">阶条件必要非充分；标准线性排除限制下，秩条件刻画独立信息是否足够。不可识别不能靠2SLS解决；恰好识别可ILS或IV/2SLS；过度识别常用2SLS。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">ILS（间接最小二乘）</strong>：恰好识别时，先用OLS估计简约式，再利用系数对应或消元反推结构参数。例 $C=a+bY+u$，简约估计 $\\hat C=80+3I,\\hat Y=80+4I$，则 $b=3/4=.75,a=80-.75\\times80=20$。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">IV</strong>：工具变量满足相关性（与内生解释变量相关）和外生性（与结构扰动正交，排除限制有效）。简单单内生、单工具且含截距时 $\\hat\\beta_{IV}=\\sum (Z_i-\\bar Z)(Y_i-\\bar Y)/\\sum(Z_i-\\bar Z)(X_i-\\bar X)$，分母不为0；本课程优先概念，不做复杂计算。</p><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">2SLS 考场固定格式</strong>：</p><ol class=\"econ-ol\"><li>圈出指定目标结构式右侧的每个当期内生变量。</li><li>第一阶段，将每一个这样的内生解释变量对系统全部有效前定变量回归，取得拟合值（拟合式无扰动项）。</li><li>第二阶段，目标结构式左侧仍用实际观测值；原右侧内生变量用其拟合值替换，原直接前定变量保留。</li><li>正确IV条件下，预测部分利用外生变异识别结构参数，适当条件下估计相合；不保证有限样本无偏。推断须用正确2SLS标准误。</li></ol><p class=\"econ-p\">例：</p><div class=\"katex-block\">$$\nY=a_0+a_1M+a_2I+u_1,\\qquad M=b_0+b_1Y+b_2G+u_2\n$$</div><p class=\"econ-p\">估第一式Y（假设I、G有效外生并满足识别）：第一阶段 $M=\\pi_0+\\pi_1I+\\pi_2G+v$，拟合 $\\hat M=\\hat\\pi_0+\\hat\\pi_1I+\\hat\\pi_2G$；第二阶段用实际Y对 $\\hat M,I$ 回归。若估第二式M，第一阶段才是Y对I、G。</p>",
      "weakNotes": [
        "【R2-E21/E22、CH11-R04/R07】m、k曾混为斜率数；2SLS反复将当期内生变量放入第一阶段，第二轮还估错目标方程、拟合式带扰动。先圈题目要求估哪条式，再开始写。"
      ],
      "isWeak": true,
      "isStar": true
    },
    {
      "id": "econ-28",
      "code": "考点28",
      "num": 28,
      "chapter": "第11章 联立方程",
      "chapterShort": "第11章 联立方程",
      "title": "简约式基础计算",
      "category": "point",
      "bodyHtml": "<p class=\"econ-p\">对 $C=a+bY+u,\\ Y=C+I$：</p><div class=\"katex-block\">$$\nY=\\frac{a+I+u}{1-b},\\qquad C=\\frac{a+bI+u}{1-b}\n$$</div><p class=\"econ-p\">检查：两式左侧分别只有一个内生变量，右侧只有I、参数和扰动。结构边际消费倾向b与I对C的简约效应 $b/(1-b)$ 不同。</p>",
      "weakNotes": [
        "【个人表现】双内生消元及简单ILS已多次有正确证据，三内生及目标方程选择不稳定。依据老师提示不考太难，本册不安排复杂秩矩阵或繁琐消元。"
      ],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-a1",
      "code": "A1",
      "chapter": "底层主线与易混对比",
      "chapterShort": "主线与对比",
      "title": "四种模型问题横向比较（其他相关假定成立）",
      "category": "compare",
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>比较</th><th>严重不完全共线性</th><th>异方差</th><th>自相关</th><th>联立性偏误</th></tr></thead><tbody><tr><td>违反什么</td><td>X高度线性相关，非完全相关</td><td>条件方差不恒定</td><td>跨期误差相关</td><td>右侧内生与结构扰动相关</td></tr><tr><td>OLS无偏</td><td>是</td><td>是</td><td>严格外生下是</td><td>通常否</td></tr><tr><td>OLS一致</td><td>适当条件下是</td><td>适当条件下是</td><td>适当条件下是</td><td>通常否</td></tr><tr><td>BLUE</td><td>是</td><td>通常否</td><td>通常否</td><td>通常否</td></tr><tr><td>参数方差/SE</td><td>相对大，精度低</td><td>传统估计不可靠</td><td>传统估计不可靠</td><td>不能靠修SE解决偏误</td></tr><tr><td>推断</td><td>经典条件下有效，检验力可能弱</td><td>普通t/F不可靠</td><td>普通t/F不可靠</td><td>普通OLS推断不可靠</td></tr><tr><td>诊断</td><td>VIF、相关、辅助回归</td><td>Park/Glejser/White</td><td>DW等</td><td>经济结构、外生性及识别分析</td></tr><tr><td>补救</td><td>理论支持下处理冗余、增加信息</td><td>WLS/HC</td><td>GLS/广义差分/HAC</td><td>有效IV/ILS/2SLS</td></tr></tbody></table></div><p class=\"econ-p\">完全共线性不是第一列的极端可直接估计情况：模型不能唯一估计全部参数，通常的方差公式不再定义。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-a2",
      "code": "A2",
      "chapter": "底层主线与易混对比",
      "chapterShort": "主线与对比",
      "title": "为什么 F 检验贯穿课程",
      "category": "compare",
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>应用</th><th>原假设</th><th>衡量的差异</th></tr></thead><tbody><tr><td>总体F</td><td>所有原模型斜率=0</td><td>拟合解释均方 vs 误差均方</td></tr><tr><td>受约束F</td><td>q个参数限制成立</td><td>限制造成的额外RSS vs 噪声</td></tr><tr><td>Chow</td><td>两组结构参数相同</td><td>合并 vs 分组RSS损失</td></tr><tr><td>共线性辅助F</td><td>某X对其他X回归斜率全零</td><td>解释变量间线性关系</td></tr><tr><td>异方差辅助F</td><td>残差变换辅助回归相关斜率全零</td><td>误差幅度与X的系统关系</td></tr></tbody></table></div><p class=\"econ-p\">任何 F 都先明确是哪一个回归、哪一组限制。显著不等于每个系数显著，也不等于因果。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-a3",
      "code": "A3",
      "chapter": "底层主线与易混对比",
      "chapterShort": "主线与对比",
      "title": "参数与自由度计数（跨章节专项）",
      "category": "compare",
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>场景</th><th>数什么</th><th>公式</th></tr></thead><tbody><tr><td>原模型</td><td>k=待估参数总数，含截距（满秩）</td><td>残差df=n−k</td></tr><tr><td>总体F（含截距）</td><td>k−1=所有斜率</td><td>df=(k−1,n−k)</td></tr><tr><td>受约束F</td><td>q=独立线性限制数</td><td>(q,n−k_U)</td></tr><tr><td>Chow全变</td><td>p=每组参数总数，含截距</td><td>(p,n1+n2−2p)</td></tr><tr><td>White</td><td>m=有效辅助斜率，不含截距</td><td>LM df=m；F df=(m,n−m−1)</td></tr><tr><td>DW查表</td><td>原解释变量数，不含截距</td><td>按 n、斜率数、显著性水平查表</td></tr><tr><td>联立识别</td><td>m=系统内生；k=目标式遗漏系统变量</td><td>比较 k 与 m−1</td></tr></tbody></table></div><p class=\"econ-p\"><strong class=\"kw\" tabindex=\"0\" role=\"button\">口诀</strong>：别先背字母，先问在数哪个模型、哪一类参数、哪些限制。</p>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    },
    {
      "id": "econ-a4",
      "code": "A4",
      "chapter": "底层主线与易混对比",
      "chapterShort": "主线与对比",
      "title": "稳健SE与模型变换",
      "category": "compare",
      "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>方法</th><th>改估计量系数？</th><th>改误差结构？</th><th>目标</th></tr></thead><tbody><tr><td>White/HC</td><td>否</td><td>否</td><td>异方差稳健推断</td></tr><tr><td>Newey-West/HAC</td><td>否</td><td>否</td><td>异方差与自相关稳健推断</td></tr><tr><td>WLS/GLS</td><td>通常是</td><td>正确已知结构的适当变换可实现球形误差</td><td>效率，正确条件下BLUE</td></tr><tr><td>FGLS</td><td>通常是</td><td>用估计结构近似变换</td><td>不保证有限样本BLUE</td></tr><tr><td>2SLS</td><td>通常是</td><td>不以消除异方差/自相关为目标</td><td>内生性，满足条件时一致</td></tr></tbody></table></div>",
      "weakNotes": [],
      "isWeak": false,
      "isStar": false
    }
  ],
  "formulaRows": [
    {
      "promptHtml": "含截距简单OLS",
      "formulaHtml": "$b_2=\\sum xy/\\sum x^2,\\ b_1=\\bar Y-b_2\\bar X$"
    },
    {
      "promptHtml": "误差方差无偏估计",
      "formulaHtml": "$s^2=RSS/(n-k)$"
    },
    {
      "promptHtml": "回归标准误",
      "formulaHtml": "$s=\\sqrt{s^2}$"
    },
    {
      "promptHtml": "斜率、截距估计方差",
      "formulaHtml": "$s^2/\\sum x^2$；$s^2(1/n+\\bar X^2/\\sum x^2)$"
    },
    {
      "promptHtml": "系数标准误",
      "formulaHtml": "$\\sqrt{\\widehat{Var}(\\hat\\beta_j)}$"
    },
    {
      "promptHtml": "单项 t",
      "formulaHtml": "$(b_j-\\beta_{j,0})/SE(b_j)$"
    },
    {
      "promptHtml": "双侧置信区间",
      "formulaHtml": "$b_j\\pm t_{\\alpha/2,n-k}SE(b_j)$"
    },
    {
      "promptHtml": "R²",
      "formulaHtml": "$1-RSS/TSS=ESS/TSS$"
    },
    {
      "promptHtml": "调整 R²",
      "formulaHtml": "$1-(1-R^2)(n-1)/(n-k)$"
    },
    {
      "promptHtml": "总体F（含截距）",
      "formulaHtml": "$(ESS/(k-1))/(RSS/(n-k))$"
    },
    {
      "promptHtml": "总体F R²法",
      "formulaHtml": "$[R^2/(1-R^2)](n-k)/(k-1)$"
    },
    {
      "promptHtml": "受限F ★",
      "formulaHtml": "$[(RSS_R-RSS_U)/q]/[RSS_U/(n-k_U)]$"
    },
    {
      "promptHtml": "受限F R²法（同TSS）",
      "formulaHtml": "$[(R_U^2-R_R^2)/(1-R_U^2)](n-k_U)/q$"
    },
    {
      "promptHtml": "过原点OLS",
      "formulaHtml": "$\\sum XY/\\sum X^2$"
    },
    {
      "promptHtml": "虚拟组间差",
      "formulaHtml": "$\\alpha+\\delta X$"
    },
    {
      "promptHtml": "Chow全参数",
      "formulaHtml": "$[(RSS_R-RSS_1-RSS_2)/p]/[(RSS_1+RSS_2)/(n_1+n_2-2p)]$"
    },
    {
      "promptHtml": "VIF",
      "formulaHtml": "$1/(1-R_j^2)$"
    },
    {
      "promptHtml": "Park",
      "formulaHtml": "$\\ln e^2$ 对 $\\ln X$"
    },
    {
      "promptHtml": "Glejser",
      "formulaHtml": "$"
    },
    {
      "promptHtml": "White LM",
      "formulaHtml": "$nR_{aux}^2\\sim\\chi^2(m)$（渐近）"
    },
    {
      "promptHtml": "辅助F",
      "formulaHtml": "$[R_{aux}^2/(1-R_{aux}^2)](n-m-1)/m$"
    },
    {
      "promptHtml": "White无冗余斜率数",
      "formulaHtml": "$m=p(p+3)/2$"
    },
    {
      "promptHtml": "WLS",
      "formulaHtml": "权重 $1/f_i$，除以 $\\sqrt{f_i}$"
    },
    {
      "promptHtml": "DW",
      "formulaHtml": "$\\sum (e_t-e_{t-1})^2/\\sum e_t^2$"
    },
    {
      "promptHtml": "DW估ρ",
      "formulaHtml": "$1-d/2$（近似）"
    },
    {
      "promptHtml": "★ 残差估ρ",
      "formulaHtml": "$\\sum e_te_{t-1}/\\sum e_{t-1}^2$"
    },
    {
      "promptHtml": "广义差分",
      "formulaHtml": "$Y_t-\\rho Y_{t-1}=\\beta_1(1-\\rho)+\\sum\\beta_j(X_{jt}-\\rho X_{j,t-1})+v_t$"
    },
    {
      "promptHtml": "识别阶条件",
      "formulaHtml": "k（缺失变量）与 m−1（系统内生数−1）比较"
    },
    {
      "promptHtml": "★ 2SLS",
      "formulaHtml": "目标右侧内生对全部有效前定；替换右侧内生，保留实际Y与直接前定"
    }
  ],
  "weakChecklist": [
    {
      "priority": "P1",
      "topic": "p值与检验方向",
      "evidence": "E30、R2-E04",
      "standard": "正/负t两种方向转换，完整结论"
    },
    {
      "priority": "P1",
      "topic": "参数计数及自由度",
      "evidence": "E52/E56/E61、R2-E05/E06/E15/E21",
      "standard": "混合原模型、White、Chow、识别各计数"
    },
    {
      "priority": "P1",
      "topic": "总体F/受限F统计含义",
      "evidence": "E59/E67、R2-E06/E14",
      "standard": "写H0、q、df、统计量与含义"
    },
    {
      "priority": "P1",
      "topic": "虚拟变量交互与Chow",
      "evidence": "R2-E08—11",
      "standard": "独立构建分组模型，检验并解释结构变化"
    },
    {
      "priority": "P1",
      "topic": "BLUE及修正方法",
      "evidence": "E81/E87/E92、R2-E16/E19",
      "standard": "区分共线性、异方差、自相关、内生性与对应修正"
    },
    {
      "priority": "P1",
      "topic": "异方差三检验",
      "evidence": "R2-E14/E15",
      "standard": "完整辅助方程、t/F/LM、m与结论"
    },
    {
      "priority": "P1",
      "topic": "DW及广义差分",
      "evidence": "E90/E91/R69、R2-E18/E19",
      "standard": "五条件、五区间、两个ρ方法及完整变换"
    },
    {
      "priority": "P1",
      "topic": "联立性偏误/2SLS",
      "evidence": "CH11-R03/R07、R2-E20/E22",
      "standard": "指定任一目标式，正确写两阶段及原理"
    },
    {
      "priority": "P2",
      "topic": "PRF/SRF、u/e、OLS方差",
      "evidence": "E03、R2-E01/E02",
      "standard": "公式及统计意义，方差与SE不混淆"
    },
    {
      "priority": "P2",
      "topic": "古典假定和正态",
      "evidence": "E23/E24、R2-E03",
      "standard": "独立复述与判断条件"
    },
    {
      "priority": "P2",
      "topic": "过原点",
      "evidence": "R2-E07",
      "standard": "系数、残差和、R²及比较口径"
    },
    {
      "priority": "P2",
      "topic": "共线性论述及VIF",
      "evidence": "R2-E12",
      "standard": "五点后果及补救，避免必然说法"
    },
    {
      "priority": "P2",
      "topic": "异方差案例及预测后果",
      "evidence": "R2-E13/E17",
      "standard": "说清条件波动与X的联系及完整后果"
    },
    {
      "priority": "P2",
      "topic": "联立识别与ILS、简约式",
      "evidence": "R2-E21、CH11-R02/R06",
      "standard": "简单新题独立消元、识别、反推"
    },
    {
      "priority": "P2",
      "topic": "建模步骤",
      "evidence": "R2-E23",
      "standard": "八步与第二/第三步差异"
    }
  ],
  "selfChecks": [
    "我能在看到题干后，写出公式、适用条件与每个参数的含义。",
    "我能解释 t/F/LM/DW 的统计意义，不只会计算。",
    "我能从题意独立列完整模型（含随机扰动）。",
    "我能把检验结论对应到原假设，写明存在何种证据。",
    "我能完整写出三章后果对比及修正对象。",
    "我能在新题中分清原模型、辅助模型、受限模型和无约束模型。",
    "我能对任一联立目标结构方程写出合理2SLS两阶段。",
    "我已完成无提示专项和限时综合题，并将实际错误重新写入学习档案。"
  ]
};
