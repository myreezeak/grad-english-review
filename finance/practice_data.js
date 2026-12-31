// Auto-generated from 财务管理题库_ABCD分类_v1.9.md (A/B/C calculation & application exercises)
// Run: node scripts/build_finance_practice.mjs
window.FINANCE_PRACTICE_DATA = {
  "meta": {
    "version": "v1.9",
    "updatedAt": "2026-12-31",
    "totalItems": 106,
    "counts": {
      "A": 40,
      "B": 57,
      "C": 9
    }
  },
  "items": [
    {
      "id": "FM-CH01-P09",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-11（p60，表1-8原图核对）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-11（p60，表1-8原图核对）</strong></p><p class=\"prac-p\">一年后经济衰退/强劲两种状态；无风险年利率4%。表中金额为元。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>证券</th><th>当前无套利价格</th><th>衰退现金流</th><th>强劲现金流</th></tr></thead><tbody><tr><td>A</td><td>231</td><td>0</td><td>600</td></tr><tr><td>B</td><td>346</td><td>600</td><td>0</td></tr><tr><td>C</td><td>未知</td><td>600</td><td>1800</td></tr></tbody></table></div><ol class=\"prac-ol\"><li>C的无套利价格？</li><li>两种状态等概率时，C的期望回报率和风险溢价？</li><li>强劲与衰退时，C回报率之差？</li><li>若C风险溢价为10%，有何套利机会？（可自由交易卖空。）</li><li>持有一份A与一份B的组合，期望回报率？风险特征如何？</li></ol><p class=\"prac-p\">注意：原表价格取整，组合收益率与给定4%存在细微舍入差异。</p>",
      "answerHtml": "<p class=\"prac-p\">(1) C=3A+B（衰退=600、强劲=1800），P=3×231+346=1039。 (2) E(CF)=1200；E(R)=1200/1039−1≈15.50%，风险溢价≈11.50%。 (3) 强劲R=761/1039≈73.24%，衰退R=−439/1039≈−42.25%；差1200/1039≈115.50个百分点。 (4) E(R)=14%，反推P<sub>C</sub>=1200/1.14≈1052.63，比复制组合贵，卖空C、买3A和1B，净赚≈13.63元，各状态未来净支付为0。 (5) A+B两状态均支付600，成本577，E(R)=600/577−1≈3.99%，无状态风险；受价格四舍五入影响与4%近似相等，不视为有经济意义的套利。</p>"
    },
    {
      "id": "FM-CH01-V01",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-3债券双向套利",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-3债券双向套利</strong></p><p class=\"prac-p\">一年后无风险支付1000元，市场无风险年利率4%，允许按该利率借贷及卖空债券。分别假设市场价格900元、980元；构造零初始资金、年末正收益的套利交易，计算收益。</p>",
      "answerHtml": "<p class=\"prac-p\">900元：借900立即买债，初始净0，一年后1000−936=64。980元：借债券并卖空得980，全部存款，初始净0，末期1019.2−1000=19.2。也可使用严格现金流配平的即期收益构造，合理等价。</p>"
    },
    {
      "id": "FM-CH01-V03",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-11复制定价复测",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-11复制定价复测</strong></p><p class=\"prac-p\">A当前231元、衰退/强劲支付0/600元；B当前346元、衰退/强劲支付600/0元。D衰退支付1200元、强劲支付600元。求D的复制组合和无套利价格。</p>",
      "answerHtml": "<p class=\"prac-p\">D=A+2B，231+2×346=923元。</p>"
    },
    {
      "id": "FM-CH01-S01",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "逐状态复制",
      "stemHtml": "<p class=\"prac-p\"><strong>逐状态复制</strong></p><p class=\"prac-p\">两资产A/B价格900/950元。情形一：各自一年后确定支付1000元。情形二：A仍确定1000元，B等概率800/1200。情形三：经济繁荣时A、B均支付1200，衰退时均800。假设无摩擦、可卖空；分别判断买A卖空B是否无风险套利，并解释期望相同与状态相同的区别。</p>",
      "answerHtml": "<p class=\"prac-p\">情形一套利：t0+50，t1净0；情形二t1为+200/−200，不是无风险套利；情形三各状态未来均净0，可套利t0+50。</p>"
    },
    {
      "id": "FM-CH01-S05",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "风险方向与收益率",
      "stemHtml": "<p class=\"prac-p\"><strong>风险方向与收益率</strong></p><p class=\"prac-p\">A、B等概率在繁荣/衰退支付800/0元和0/800元。原股票组合在繁荣/衰退支付1000/200元。哪种证券对冲原有组合的风险，通常更有价值？若A、B目前价320/400元，求期望收益率、以4%为无风险利率的风险溢价。说明同均值为何未必同收益率。</p>",
      "answerHtml": "<p class=\"prac-p\">A+原组合状态支付1800/200，B+原组合1000/1000；B对冲，通常价格更高。同一期望CF400元，A/B价格320/400的期望收益率分别25%和0%，风险溢价21%和−4%。</p>"
    },
    {
      "id": "FM-CH01-S06",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "价值可加性",
      "stemHtml": "<p class=\"prac-p\"><strong>价值可加性</strong></p><p class=\"prac-p\">两个相互独立且可分别实施的项目，NPV为30万元、−10万元。不存在资金约束，也无协同。总NPV为多少？价值最大化应选择哪个方案？</p>",
      "answerHtml": "<p class=\"prac-p\">合计NPV=20；只实施A可增值30且不受其他约束。</p>"
    },
    {
      "id": "R2-11",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "C各状态现金流=A+B，A的Bid/Ask=38/4…",
      "stemHtml": "<p class=\"prac-p\">R2-11（同源变式）：C各状态现金流=A+B，A的Bid/Ask=38/40、B=44/48，C同一价买卖、无其他交易费；求C无套利区间，分别在C=92、78时求操作及收益。</p>",
      "answerHtml": "<p class=\"prac-p\">[82,88]，高估买A+B卖C获利4，低估买C卖A+B获利4。</p>"
    },
    {
      "id": "FM-CH01-P11",
      "tier": "A",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "两种经济状态衰退/强劲等概率。市场指数现价917.4…",
      "stemHtml": "<p class=\"prac-p\">两种经济状态衰退/强劲等概率。市场指数现价917.43，未来现金流600/1400；无风险债券未来支付1000，现价970.87。证券A支付0/800，证券B支付800/0。分别构造指数和债券复制组合，求A、B价格、期望回报与风险溢价；解释为什么不能孤立评价证券风险。</p>",
      "answerHtml": "<p class=\"prac-p\">A=市场指数−支付600的无风险债券，价格334.91，期望回报约19.44%；B=支付1400的无风险债券−市场指数，价格441.79，期望回报约−9.46%，无风险利率3%，溢价分别约16.44%、−12.46%。</p>"
    },
    {
      "id": "FM-CH02-P02",
      "tier": "A",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "例2-5（p20）",
      "stemHtml": "<p class=\"prac-p\"><strong>例2-5（p20）</strong>：持有10000元S股票，期望回报9%、标准差27%；无风险利率4%；市场组合期望回报10%、标准差16%；假设完美市场且市场组合有效。（1）资本市场线上何组合与S股票期望回报相同但波动率更低？（2）何组合与S股票波动率相同但期望回报更高？两问均求市场及无风险权重、金额、收益率、标准差。</p>",
      "answerHtml": "<p class=\"prac-p\">(1) x=(9%−4%)/(10%−4%)=5/6=83.333%，无风险16.667%；8333.33/1666.67元；标准差13.333%，收益9%。(2) x=27%/16%=1.6875，市场168.75%，无风险−68.75%，借款6875元并投资16875元；收益率4%+1.6875×6%=14.125%，标准差27%。</p>"
    },
    {
      "id": "FM-CH02-S08",
      "tier": "A",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "个股波动30%，市场20%，相关0.8。求β；市场收…",
      "stemHtml": "<p class=\"prac-p\">个股波动30%，市场20%，相关0.8。求β；市场收益率上升10个百分点时仅考虑市场因素，个股变动多少？</p>",
      "answerHtml": "<p class=\"prac-p\">β=1.2，预计市场因素导致+12个百分点。CAPM截距是r<sub>f</sub>；回归响应区别于定价模型均衡预测。</p>"
    },
    {
      "id": "FM-CH02-S09",
      "tier": "A",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "个股波动40%，市场25%，相关0.75，r_f=3…",
      "stemHtml": "<p class=\"prac-p\">个股波动40%，市场25%，相关0.75，r<sub>f</sub>=3%，市场期望11%；求β、市场溢价、个股溢价及r<sub>E</sub>。</p>",
      "answerHtml": "<p class=\"prac-p\">1.2，8%，9.6%，12.6%。</p>"
    },
    {
      "id": "FM-CH02-S10",
      "tier": "A",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "CAPM多选：A投资者风险资产组合构成相同；B总组合…",
      "stemHtml": "<p class=\"prac-p\">CAPM多选：A投资者风险资产组合构成相同；B总组合风险均相同；C CML横轴标准差、SML横轴β；D β=0证券必然无风险；E β=1证券期望收益等于市场组合。</p>",
      "answerHtml": "<p class=\"prac-p\">ACE；D错在β=0仍可有非系统风险。</p>"
    },
    {
      "id": "R2-09",
      "tier": "A",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "CAPM假设下持有个股20000，rf3%、市场E(…",
      "stemHtml": "<p class=\"prac-p\">R2-09（自研）：CAPM假设下持有个股20000，rf3%、市场E(R)11%、SD20%、个股β1.5、SD35%；求均衡期望收益率，构建同收益有效组合，求权重、金额、借款、标准差。</p>",
      "answerHtml": "<p class=\"prac-p\">15%，1.5/−.5，30000/借10000，SD30%。</p>"
    },
    {
      "id": "FM-CH04-P03",
      "tier": "A",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "p12–14 杠杆资本重整例",
      "stemHtml": "<p class=\"prac-p\"><strong>p12–14 杠杆资本重整例</strong>：无税，无杠杆公司预期明年EBIT1000万元，当前1000万股、每股7.5元，拟以8%利率借款1500万元并按7.5元回购股票。求回购后股权价值、股数、股价、EPS；若EBIT仅400万元，求回购前后EPS；求EBIT-EPS无差别点。进一步假定未来EBIT无增长且所有利润作为股利发放，求无杠杆/有杠杆股权资本成本，并解释股价为何不变。</p>",
      "answerHtml": "<p class=\"prac-p\">V=7500，D=1500，E=6000，回购200万股、剩800万股，股价7.5元。EPS从1变1.1；EBIT=400时0.4和0.35；无差别点600万元，超过则有杠杆EPS高，低于则无杠杆EPS高。r<sub>U</sub>=1/7.5=13.3333%，r<sub>E</sub>=r<sub>U</sub>+(D/E)(r<sub>U</sub>−r<sub>D</sub>)=14.6667%；1.1/r<sub>E</sub>=7.5。更高股权资本成本抵消EPS提高。</p>"
    },
    {
      "id": "FM-CH04-P04",
      "tier": "A",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-5（p18，固定杠杆比税盾原题）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-5（p18，固定杠杆比税盾原题）</strong>：明年自由现金流400万元，以后每年以4%固定速率永续增长。股权资本成本10%、债务资本成本6%、所得税25%；公司始终维持0.5的目标债务股权比。求利息税盾价值。教学分问：债务/股权权重、税后WACC、无杠杆资本成本、V<sub>L</sub>、V<sub>U</sub>、税盾现值。</p>",
      "answerHtml": "<p class=\"prac-p\">D/V=1/3、E/V=2/3；r<sub>WACC</sub>=8.1666667%，r<sub>U</sub>=8.6666667%；V<sub>L</sub>=9600、V<sub>U</sub>=8571.43、PV(TS)=1028.57万元。固定目标比模型下r<sub>U</sub>=E/V<em>r<sub>E</sub>+D/V</em>r<sub>D</sub>。V<sub>L</sub>漏g答4897.939。</p>"
    },
    {
      "id": "FM-CH04-V01",
      "tier": "A",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "P04同源独立复测",
      "stemHtml": "<p class=\"prac-p\"><strong>P04同源独立复测</strong>：预计下一年自由现金流330万元，以后按3.2%永续增长；r<sub>E</sub>=12%，r<sub>D</sub>=5%，T<sub>c</sub>=25%，固定目标D/E=2/3。求D/V、E/V、r<sub>WACC</sub>、r<sub>U</sub>、V<sub>L</sub>、V<sub>U</sub>、PV(TS)。</p>",
      "answerHtml": "<p class=\"prac-p\">D/V=0.4、E/V=0.6；r<sub>WACC</sub>=8.7%、r<sub>U</sub>=9.2%；V<sub>L</sub>=6000、V<sub>U</sub>=5500、PV(TS)=500万元。WACC漏税答9.2%，后续误用T<sub>cD</sub>得错误税盾、V<sub>U</sub>/V<sub>L</sub>。</p>"
    },
    {
      "id": "FM-CH04-V02",
      "tier": "A",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "P04反向综合变式",
      "stemHtml": "<p class=\"prac-p\"><strong>P04反向综合变式</strong>：上市公司始终维持固定目标债务股权比；当前E=6000万元、D=6000万元、下一年FCF=600万元、永续增长率3%、r<sub>D</sub>=8%、T<sub>c</sub>=25%。求V<sub>L</sub>、r<sub>WACC</sub>、r<sub>E</sub>、r<sub>U</sub>、V<sub>U</sub>、PV(TS)；判断能否直接使用T<sub>cD</sub>计算税盾现值，说明理由。</p>",
      "answerHtml": "<p class=\"prac-p\">V<sub>L</sub>=12000；r<sub>WACC</sub>=600/12000+3%=8%；r<sub>E</sub>=(8%−0.5<em>8%</em>(1−25%))/0.5=10%；r<sub>U</sub>=0.5<em>10%+0.5</em>8%=9%；V<sub>U</sub>=600/(9%−3%)=10000；PV(TS)=2000万元。T<sub>cD</sub>=1500并非本题税盾现值，固定目标比不同于永久固定债务。</p>"
    },
    {
      "id": "FM-CH04-S01",
      "tier": "A",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "利息税盾",
      "stemHtml": "<p class=\"prac-p\"><strong>利息税盾</strong>：债务3000万元，利率8%，税率25%，利息全额抵税。求年利息、年度税盾金额、税后利息成本。</p>",
      "answerHtml": "<p class=\"prac-p\">240、60、180万元。</p>"
    },
    {
      "id": "FM-CH08-S01",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "收入800、付现成本400、折旧100、CapEx6…",
      "stemHtml": "<p class=\"prac-p\">收入800、付现成本400、折旧100、CapEx60、ΔNWC30、T<sub>c25</sub>%。求EBITDA、EBIT、折旧税盾及两式FCF。</p>",
      "answerHtml": "<p class=\"prac-p\">400、300、25、235。</p>"
    },
    {
      "id": "FM-CH08-S03",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "D/E=.6、r_E14%、r_D6%、T_c25%…",
      "stemHtml": "<p class=\"prac-p\">D/E=.6、r<sub>E14</sub>%、r<sub>D6</sub>%、T<sub>c25</sub>%，持续目标杠杆。求市场价值权重、r<sub>U</sub>、WACC及差额。</p>",
      "answerHtml": "<p class=\"prac-p\">E/V=5/8、D/V=3/8、r<sub>U11</sub>%、WACC10.4375%、差0.5625个百分点。</p>"
    },
    {
      "id": "FM-CH08-R01",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "收入1000、付现营业成本600、折旧100、利息4…",
      "stemHtml": "<p class=\"prac-p\">收入1000、付现营业成本600、折旧100、利息40、资本支出80、NWC增加20、税率25%。求EBIT、NOPAT、FCF（万元）。</p>",
      "answerHtml": "<p class=\"prac-p\">EBITDA400、EBIT300、NOPAT225、FCF225+100−80−20=225</p>"
    },
    {
      "id": "FM-CH08-R02",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "沿用FM-CH08-R01的收入、成本、折旧、利息和…",
      "stemHtml": "<p class=\"prac-p\">沿用FM-CH08-R01的收入、成本、折旧、利息和税率；资本支出改60、NWC减少30，求FCF。</p>",
      "answerHtml": "<p class=\"prac-p\">325−60−(−30)=295。</p>"
    },
    {
      "id": "FM-CH08-R03",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（债券）",
      "stemHtml": "<p class=\"prac-p\"><strong>（债券）</strong>：面值1000、票息6%、YTM8%、剩3年、年末付息到期还本。求年利息、债券市值及折/平/溢价。</p>",
      "answerHtml": "<p class=\"prac-p\">60；D=60(P/A,8%,3)+1000(P/F,8%,3)≈948.46；折价。</p>"
    },
    {
      "id": "FM-CH08-R04",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（WACC）",
      "stemHtml": "<p class=\"prac-p\"><strong>（WACC）</strong>：固定D/E=.5、r<sub>E12</sub>%、r<sub>D6</sub>%、税率25%。求权重、r<sub>U</sub>、WACC。</p>",
      "answerHtml": "<p class=\"prac-p\">D/V=1/3、E/V=2/3、r<sub>U10</sub>%、WACC9.5%。</p>"
    },
    {
      "id": "FM-CH08-R05",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（反推）",
      "stemHtml": "<p class=\"prac-p\"><strong>（反推）</strong>：E6000、D4000、FCF0=500、g=4%、永续固定目标资本结构、无超额现金。求V<sub>L</sub>、FCF1、WACC。</p>",
      "answerHtml": "<p class=\"prac-p\">10000、520、9.2%。</p>"
    },
    {
      "id": "FM-CH08-R06",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（例8-5/8-10同源）",
      "stemHtml": "<p class=\"prac-p\"><strong>（例8-5/8-10同源）</strong>：FCF1=340、g3%、I0=7000、WACC7.25%、r<sub>U8</sub>%、r<sub>D6</sub>%、D0=4000、T25%、持续目标D/E。分别WACC/APV求V<sub>L</sub>和NPV；APV列V<sub>U</sub>、利息、首期税盾与税盾现值。</p><p class=\"prac-p\">第二轮追加要求（R2-03）：rE=10%、D/E=1，先算rU与WACC，其余条件不变。</p>",
      "answerHtml": "<p class=\"prac-p\">WACC V<sub>L</sub>=340/(.0725−.03)=8000，NPV1000；APV V<sub>U</sub>=6800、I1=240、TS1=60、PV(TS)=60/(.08−.03)=1200、V<sub>L8000</sub>、NPV1000。</p><p class=\"prac-p\">【第二轮追加 R2-03】权重各1/2，rU8%、WACC7.25%、VU6800、首期税盾60、PV1200、VL8000、NPV1000。</p>"
    },
    {
      "id": "FM-CH08-R11",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（双方法完整对照）",
      "stemHtml": "<p class=\"prac-p\"><strong>（双方法完整对照）</strong>：I0=5500、FCF1=360、g3%、r<sub>U9</sub>%、r<sub>D5</sub>%、r<sub>E13</sub>.8%、目标D/E=1.2、D0=3600、T20%，项目系统风险同现有业务。WACC求权重、WACC、V<sub>L</sub>、NPV；APV求V<sub>U</sub>、首期税盾、税盾PV、V<sub>L</sub>、NPV。比较两法，最后金额保留两位。</p>",
      "answerHtml": "<p class=\"prac-p\">权重6/11和5/11、WACC=8.454545…%、V<sub>L</sub>=360/(WACC−.03)=6600、NPV1100；APV V<sub>U</sub>=6000、TS36、PV600、V<sub>L6600</sub>、NPV1100。完整精度核算（提前舍入8.45%产生非经济差异）。</p>"
    },
    {
      "id": "R2-04",
      "tier": "A",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "下一年度EBIT800、折旧摊销100、CapEx1…",
      "stemHtml": "<p class=\"prac-p\">R2-04（自研）：下一年度EBIT800、折旧摊销100、CapEx150、ΔNWC50、税率25%，股权市值6000，债券面值4000，票息5%、YTM6%、剩余3年，每年末付息到期还本，FCF永续增长3%，无超额现金、稳定资本结构；求FCF1、债券市值、企业价值、反推WACC（万元）。</p>",
      "answerHtml": "<p class=\"prac-p\">500；200×[1−1.06^−3]/.06+4000/1.06³=3893.08；9893.08；500/9893.08+3%=8.05%。</p>"
    },
    {
      "id": "FM-CH12-S05",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "S0=100、P0=10、K105、T1年、r5%，…",
      "stemHtml": "<p class=\"prac-p\">S0=100、P0=10、K105、T1年、r5%，求Call；另K100、画股票+Put与零息债券+Call的价值图，写平价与文字说明。</p>",
      "answerHtml": "<p class=\"prac-p\">C0=10；平价两组终端均max(K,S<sub>T</sub>)，S0+P0=PV(K)+C0；图及文字见第12章总结。</p>"
    },
    {
      "id": "FM-CH12-P01",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "（PPT p9 例12-1）",
      "stemHtml": "<p class=\"prac-p\"><strong>（PPT p9 例12-1）</strong>：S0=20、C0=3、P0=1、K20、T1年、r5%，有无套利？如何进行，验证到期现金流？</p>",
      "answerHtml": "<p class=\"prac-p\">A21、B22.047619…；买股票、买Put、借19.047619…、卖Call，净流入1.047619…；任一到期股价均抵消。</p>"
    },
    {
      "id": "FM-CH12-P02",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "（PPT p9 例12-2）",
      "stemHtml": "<p class=\"prac-p\"><strong>（PPT p9 例12-2）</strong>：客户想购买Call，K20、到期1年；经纪商可购买同标的同执行价到期日Put，P0=3.2，S0=19，r4%。经纪商出售Call的盈亏平衡报价及严格获利条件？若复制成本换5，买方与卖方套利报价方向？</p>",
      "answerHtml": "<p class=\"prac-p\">复制成本19+3.2−20/1.04=2.969230769…；卖方报价严格大于成本；若成本5，则买方C&lt;5、卖方C&gt;5（均须对冲）。</p>"
    },
    {
      "id": "FM-CH12-R01",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "（自研）",
      "stemHtml": "<p class=\"prac-p\"><strong>（自研）</strong>：两期Put S0=100，每期上涨20元或下跌20元，K110、每期r5%。画整体与三小树，求三组Δ/B/V。</p>",
      "answerHtml": "<p class=\"prac-p\">终端0/10/50；右上Δ−.250、B33.33、V3.33；右下Δ−1.000、B104.76、V24.76；左Δ−.536、B64.40、V10.83。</p>"
    },
    {
      "id": "FM-CH12-R02",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "（PPT p18–19同源Put变式）",
      "stemHtml": "<p class=\"prac-p\"><strong>（PPT p18–19同源Put变式）</strong>：S0=30；t1股价36/26；t2股价42/32/22；K38、每期r3%，Put定价，四图及三组Δ/B/V。</p>",
      "answerHtml": "<p class=\"prac-p\">终端0/6/16；右上Δ−.600、B24.47、V2.87；右下Δ−1.000、B36.89、V10.89；左Δ−.803、B30.84、V6.76。</p>"
    },
    {
      "id": "FM-CH12-P03",
      "tier": "A",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "（PPT p18–19原Call）",
      "stemHtml": "<p class=\"prac-p\"><strong>（PPT p18–19原Call）</strong>：使用R02完全相同股价与参数，改为Call，四图及三组Δ/B/V。</p>",
      "answerHtml": "<p class=\"prac-p\">终端4/0/0；右上Δ.400、B−12.43、V1.97；右下Δ0.000、B0.00、V0.00；左Δ.197、B−4.98、V0.94。以上均完整精度计算后展示。</p>"
    },
    {
      "id": "FM-CH13-P01",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "例13-13（13.pptx p57—58，整理并补充计算条件）",
      "stemHtml": "<p class=\"prac-p\"><strong>例13-13（13.pptx p57—58，整理并补充计算条件）</strong>：D公司扩张需1000万元。6个月基准4%，10年基准6%，初始信用息差1%，短期半年滚动或长期固定；担心利率上升，期待信用评级改善。10年期互换可交换固定6%和6个月浮动基准。选择贷款和互换方向，写净借款利率公式并求当前利率。补充变式：三年后基准8%、息差0.3%，求净借款利率。</p>",
      "answerHtml": "<p class=\"prac-p\">短期滚动、付固定6%收浮动，(r<sub>t</sub>+δ_t)+6%−r<sub>t</sub>=6%+δ_t；7%、6.3%。</p>"
    },
    {
      "id": "FM-CH13-P02",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "例13-14上半部分（13.pptx p59，整理并补充计算条件）",
      "stemHtml": "<p class=\"prac-p\"><strong>例13-14上半部分（13.pptx p59，整理并补充计算条件）</strong>：L公司借1000万元，AA级长期基准8%，公司长期固定贷款8.5%；预期市场降息但担心信用恶化。可互换固定8%和浮动基准。选择贷款和互换收付方向，写净借款利率公式。补充变式：市场浮动5%、新借款息差2%，求原策略净利率。</p><p class=\"prac-p\">第二轮复测（R2-06）：补充当前短期基准6%，三年后浮动基准5%、新息差2%，求净利率及年化净息（万元）。</p>",
      "answerHtml": "<p class=\"prac-p\">长期固定8.5%，付浮动收固定8%，8.5%+r<sub>t</sub>−8%=0.5%+r<sub>t</sub>；未来5.5%，不加新借款息差2%。</p><p class=\"prac-p\">【第二轮复测 R2-06】长期固定8.5%，付浮收固定8%，5.5%，55。</p>"
    },
    {
      "id": "FM-CH13-V01",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "P02对照变式",
      "stemHtml": "<p class=\"prac-p\"><strong>P02对照变式</strong>：L公司借1000万元10年，长期基准8%、短期基准4%、初始息差0.5%，互换固定8%与短期浮动，名义本金1000万元。五年后短期基准3%、息差4%。比较短期滚动无互换、长期固定无互换、长期固定加互换利率；说明策略方向并求互换后年化利息。</p>",
      "answerHtml": "<p class=\"prac-p\">7%、8.5%、3.5%；长期固定付浮收固，年化35万元。</p>"
    },
    {
      "id": "FM-CH13-V02",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "自研综合",
      "stemHtml": "<p class=\"prac-p\"><strong>自研综合</strong>：借2000万元10年，短期基准5%、长期基准7%、初始息差1.5%，10年互换固定7%与短期浮动。情形A担心加息、期待评级提高，三年后基准9%、息差0.5%。情形B期待降息、担心评级恶化，三年后基准3%、息差3%。分别选择借款与互换方向、写净利率公式，计算三年后净利率与年化净利息。上述各题按课件简化模型、合同正常履行，名义本金/基准匹配、忽略费用。</p>",
      "answerHtml": "<p class=\"prac-p\">A短期滚动付固收浮，7%+δ_t=7.5%，150万元；B长期固定付浮收固，8.5%−7%+r<sub>t</sub>=1.5%+r<sub>t</sub>=4.5%，90万元。实际分期金额按周期折算。</p>"
    },
    {
      "id": "R2-07",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "借2000，短期基准4%、长期固定基准6%、当前息差…",
      "stemHtml": "<p class=\"prac-p\">R2-07（例13-13同源）：借2000，短期基准4%、长期固定基准6%、当前息差1.5%、互换固定6%，怕市场利率上升但预期评级改善；三年后短期基准8%、息差0.5%，本金及互换名义本金不变，求贷款方式、互换收付、当前净率、三年后净率及年化净息。</p>",
      "answerHtml": "<p class=\"prac-p\">短期浮动贷款、付固定收浮动；7.5%、6.5%、130。</p>"
    },
    {
      "id": "FM-CH13-P15",
      "tier": "A",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "筹1000万元，短期贷款LIBOR+1%，10年期固…",
      "stemHtml": "<p class=\"prac-p\">筹1000万元，短期贷款LIBOR+1%，10年期固定债券为国债收益率7.6%+2.5%，互换固定8%换LIBOR。预计评级提升但怕利率上升，求借款及互换策略与有效借款利率。三年后新7年国债收益率9.1%、新信用息差0.5%、新7年互换固定9.5%，如何锁定新信用质量，求后七年有效借款利率。</p>",
      "answerHtml": "<p class=\"prac-p\">第一问短浮+付固定8%收LIBOR，9%。第二问需保留/处置原互换并明确新交易现金流；若继续原互换，同时转入按9.6%固定贷款并用新互换收9.5%付浮动，则净8.1%（不计合同调整成本）；题目未说明解除原互换的成本，不宜直接按9.6%替代原策略。</p>"
    },
    {
      "id": "FM-CH01-P01",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-1（p33–34）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-1（p33–34）</strong></p><p class=\"prac-p\">珠宝商今天可以用170克铂金换100克黄金。现货市场无摩擦地以210.30元/克交易铂金、377.92元/克交易黄金。计算这项交换的净价值。若珠宝商不喜欢黄金，是否改变该净市场价值？</p>",
      "answerHtml": "<p class=\"prac-p\">170×210.30=35751；100×377.92=37792；净价值2041元。若竞争市场可以按市价自由买卖，不喜欢黄金不改变净市场价值。</p>"
    },
    {
      "id": "FM-CH01-P02",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-2a（p35）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-2a（p35）</strong></p><p class=\"prac-p\">获奖者可获演唱会门票（面值180元）或已售罄的足球赛门票（面值100元），不可兼得。本人不喜欢演唱会、喜欢足球。线上竞争市场买卖价格分别140元和120元，不考虑费用。选何奖品？为何？</p>",
      "answerHtml": "<p class=\"prac-p\">选演唱会票按140卖出、120买足球票，余20元；比较市场价格不是面值。</p>"
    },
    {
      "id": "FM-CH01-P03",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-2b（p37，未独立训练）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-2b（p37，未独立训练）</strong></p><p class=\"prac-p\">某银行为开新账户者提供iPad，零售价329美元；不存在竞争性交易市场。若本来就准备购买，礼品对本人价值多少？若不需要，可卖给朋友得250美元，其价值至少多少？解释为何个人偏好可能影响估值。</p>",
      "answerHtml": "<p class=\"prac-p\">原本确定要买时节约329美元；完全不需要时可兑现250美元，价值至少250。题设下视偏好与可实际交易选择，课件给出250—329的比较。</p>"
    },
    {
      "id": "FM-CH01-P04",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-3（p39）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-3（p39）</strong></p><p class=\"prac-p\">一只债券一年后支付1000元无风险现金流，无其他支付，无风险年利率4%。在无摩擦、无套利市场中求债券当前价格。</p>",
      "answerHtml": "<p class=\"prac-p\">1000/1.04≈961.54元。复制为同期限存款/无风险现金流。</p>"
    },
    {
      "id": "FM-CH01-P05",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-4（p42）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-4（p42）</strong></p><p class=\"prac-p\">做市商报价（美元）：</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>情形</th><th>NYSE买价</th><th>NYSE卖价</th><th>Nasdaq买价</th><th>Nasdaq卖价</th></tr></thead><tbody><tr><td>初始</td><td>28.05</td><td>28.15</td><td>27.92</td><td>27.96</td></tr><tr><td>修改</td><td>28.05</td><td>28.15</td><td>27.96</td><td>28.06</td></tr></tbody></table></div><p class=\"prac-p\">两情形分别有无套利？若有如何构造交易、每股获利多少？最高做市商买价与最低卖价应满足何关系以消除套利？</p>",
      "answerHtml": "<p class=\"prac-p\">初始Nasdaq按27.96买，NYSE按28.05卖，净0.09美元/股。调整后最高Bid28.05≤最低Ask28.06，不能套利。一般最高Bid≤最低Ask为无可执行跨市价差。</p>"
    },
    {
      "id": "FM-CH01-P06",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-5（p43；核对教材P12勘误第2条）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-5（p43；核对教材P12勘误第2条）</strong></p><p class=\"prac-p\">投资组合由1股A股票与1只一年后支付100元的债券构成。组合现行买价141.75元、卖价142.55元；债券买价92.65元、卖价93.86元（做市商报价）。求A的无套利价格区间。若股价不在区间，如何套利？（假设股票可按单一价格自由买卖，卖空可行，除报价价差无额外摩擦。）补充课堂具体情景：若A价52元，列三笔交易及利润。</p>",
      "answerHtml": "<p class=\"prac-p\">合成股票Bid=141.75−93.86=47.89；合成Ask=142.55−92.65=49.90（净支出，不把−49.90误当价格）。单一股价应在[47.89,49.90]。若高于上限，买组合、卖空债券和股票；低于下限，卖空组合、买债券和股票。52元时：−142.55+92.65+52=2.10元。</p>"
    },
    {
      "id": "FM-CH01-P07",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-8（p45–47）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-8（p45–47）</strong></p><p class=\"prac-p\">开办业务后决定读研。一位投资者确定愿以12万元今天或一年后购买业务。无风险年利率5%，所有现金流无风险。A现在转让；B缩减规模继续运营一年再转让，今天支出2万元且年末营业现金利润3万元；C雇他人经营一年后转让，今天支出3万元且年末营业现金利润5万元。哪项价值最大？若今天需交学费4万元且无其他资金，可自由借贷，是否改选立即转让，如何解决资金缺口？（同源快测：学费改6万元。）</p>",
      "answerHtml": "<p class=\"prac-p\">NPV1=12；NPV2=−2+15/1.05≈12.286；NPV3=−3+17/1.05≈13.190万元，C最高。学费4且无现有资金，借7（经营3+学费4），末期偿7.35，剩9.65；扣学费后NPV=9.19，对比立即转让8；若学费6借9。</p>"
    },
    {
      "id": "FM-CH01-P10",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "p56风险厌恶课堂例（讲解参考）",
      "stemHtml": "<p class=\"prac-p\"><strong>p56风险厌恶课堂例（讲解参考）</strong></p><p class=\"prac-p\">当前财富10万元，参与公平游戏后等概率成为15万元或5万元。效用U(W)=ln W。计算期望财富、期望效用、确定性等值和货币风险补偿，说明为何拒绝游戏。使用未提前舍入的数值。</p>",
      "answerHtml": "<p class=\"prac-p\">E(W)=10万元；EU=0.5 ln(15)+0.5 ln(5)=ln√75（万元单位）；CE=√75≈8.6603万元；货币补偿≈1.3397万元。课件使用元且先把EU舍入为11.37再反算，得到约86681.87元；用未舍入的原始数字更精确（86602.54元）。因为CE小于确定10万元，拒绝公平游戏。</p>"
    },
    {
      "id": "FM-CH01-V02",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-5区间与双向套利",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-5区间与双向套利</strong></p><p class=\"prac-p\">组合=1股B股票+1只债券，组合Bid/Ask=180/184元，债券Bid/Ask=96/98元。允许卖空、无额外费用，股票可按单一价自由买卖。求无套利价格区间、两端交易方向。若股价92元、78元，分别列出三笔交易与净收益。</p>",
      "answerHtml": "<p class=\"prac-p\">合成Bid=180−98=82；Ask=184−96=88。92元高估：买组合−184、卖空债券+96、卖空股票+92，收益4；78元低估：卖空组合+180、买债券−98、买股票−78，收益4。</p>"
    },
    {
      "id": "FM-CH01-V04",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-2a票务变式",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-2a票务变式</strong></p><p class=\"prac-p\">只能以110元卖出演唱会票，购买足球票需120元；本人喜欢足球。选择何奖品？比较两种操作。</p>",
      "answerHtml": "<p class=\"prac-p\">直接选足球票，避免另付10元（若能够实现足球消费）。</p>"
    },
    {
      "id": "FM-CH01-S02",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "普通年金",
      "stemHtml": "<p class=\"prac-p\"><strong>普通年金</strong></p><p class=\"prac-p\">每年末1000元，持续5年，年折现率8%，求现值。</p>",
      "answerHtml": "<p class=\"prac-p\">PV=1000×[1−(1.08)^−5]/0.08≈3992.71元。系数(P/A,8%,5)≈3.99271。</p>"
    },
    {
      "id": "FM-CH01-S03",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "递延永续年金",
      "stemHtml": "<p class=\"prac-p\"><strong>递延永续年金</strong></p><p class=\"prac-p\">第3年末首次支付100元，此后每年末支付100元永久持续，折现率5%，求第0年现值。若首付改第6年末，公式算出前一期价值后再折现多少期？</p>",
      "answerHtml": "<p class=\"prac-p\">C/r=2000为第2年末价值；PV0=2000/1.05²≈1814.06元。第6年首付应折现5期。</p>"
    },
    {
      "id": "FM-CH01-S04",
      "tier": "B",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "两类基础模型练习（分问独立）",
      "stemHtml": "<p class=\"prac-p\"><strong>两类基础模型练习（分问独立）</strong></p><p class=\"prac-p\">(a) 某公司刚支付每股股利2元，未来永久增长4%，股权资本成本10%，求当前股票理论价值。</p><p class=\"prac-p\">(b) 效用U(W)=ln W，财富等概率为16万元、4万元，求期望财富、CE与货币风险补偿。附概念：确定10万元与等概率16/6、18/8万元两种风险方案，各自比较效用。</p>",
      "answerHtml": "<p class=\"prac-p\">(a) D1=2×1.04=2.08，P=2.08/(0.10−0.04)=34.67元。 (b) E(W)=10、CE=√(16×4)=8、货币补偿2万元；确定10 vs 风险16/6的CE=√96≈9.80，前者优；风险18/8的CE=12，后者优。</p>"
    },
    {
      "id": "FM-CH02-P01",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "p6保险例",
      "stemHtml": "<p class=\"prac-p\"><strong>p6保险例</strong>：某地区家庭失窃与地震损失各自发生概率均1%，损失强度及赔付相同。保险公司分别承保10万份各类保险。假设失窃事件近似独立、地震损失高度相关，两种组合风险是否相同？解释（课件例被讲授，未独立作答）。</p>",
      "answerHtml": "<p class=\"prac-p\">不相同，失窃近似独立风险可降低，区域共同地震风险难以通过增加同地承保数量消除。</p>"
    },
    {
      "id": "FM-CH02-P03",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "例2-6（p26）",
      "stemHtml": "<p class=\"prac-p\"><strong>例2-6（p26）</strong>：当前20万元投资O基金，期望回报15%、波动率20%，无风险利率3%；R期望回报9%、波动率35%，与O相关系数0.1。是否还应投资R，从而改善组合有效性？教学分问：求R相对O的β、必要回报率、边际投资方向。变式：R期望回报降为4%，其余不变。</p>",
      "answerHtml": "<p class=\"prac-p\">β=0.1×35%/20%=0.175，必要回报3%+0.175×12%=5.1%，9%&gt;5.1%，适量增持可提高夏普；变式4%&lt;5.1%，不增持，允许下调则下调头寸。若按原20万元追加借款2万元投资R，净权重O=1,R=0.1,rf=−0.1，E=15.6%，方差0.042625，标准差20.646%，SR约0.6103高于0.6，仅示范非全局最优。</p>"
    },
    {
      "id": "FM-CH02-S01",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "A/B现价各100，繁荣/衰退等概率，分别支付140…",
      "stemHtml": "<p class=\"prac-p\">A/B现价各100，繁荣/衰退等概率，分别支付140/80、80/140。求各自及组合期望收益率，判断组合风险。变式B支付130/90，其余不变，是否存在系统风险？</p>",
      "answerHtml": "<p class=\"prac-p\">A/B期望现金流均110元，各收益10%；组合成本200、各状态220，收益10%、题设状态无风险；变式组合270/170，存在市场共同风险。</p>"
    },
    {
      "id": "FM-CH02-S02",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "A、B市场风险敞口β相同，A的非系统风险更高。在CA…",
      "stemHtml": "<p class=\"prac-p\">A、B市场风险敞口β相同，A的非系统风险更高。在CAPM下风险溢价哪个更高？</p>",
      "answerHtml": "<p class=\"prac-p\">相同，β相同非系统风险不获得CAPM补偿。</p>"
    },
    {
      "id": "FM-CH02-S05",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "两证券权重60%/40%，期望回报10%/15%，标…",
      "stemHtml": "<p class=\"prac-p\">两证券权重60%/40%，期望回报10%/15%，标准差20%/30%，相关系数0.5。求组合期望收益率、方差、标准差。</p>",
      "answerHtml": "<p class=\"prac-p\">12%，0.0432，20.7846%。</p>"
    },
    {
      "id": "FM-CH02-S06",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "多选有效组合：A一定具有最低风险；B同风险收益最高；…",
      "stemHtml": "<p class=\"prac-p\">多选有效组合：A一定具有最低风险；B同风险收益最高；C同收益风险最低；D有效前沿可存在多个有效组合；E即使无无风险资产，所有投资者必选择同一风险证券组合。</p>",
      "answerHtml": "<p class=\"prac-p\">BCD。</p>"
    },
    {
      "id": "FM-CH02-S07",
      "tier": "B",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "无风险利率3%，A/B/C期望回报9%/15%/12…",
      "stemHtml": "<p class=\"prac-p\">无风险利率3%，A/B/C期望回报9%/15%/12%，标准差10%/20%/12%，求最高夏普比率。</p>",
      "answerHtml": "<p class=\"prac-p\">A=0.6，B=0.6，C=0.75；C最高。</p>"
    },
    {
      "id": "FM-CH04-P01",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-1（p3–4）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-1（p3–4）</strong>：完美资本市场，公司仅有一项投资机会：初始投资850万元，仅运营一年后清算，强劲/衰退经济状态下现金流1410/830万元，概率各50%。无风险利率4%，项目合理风险溢价8%。求全股权融资的股权价值、NPV；若借入500万元无风险债务，求债权和股权到期现金流及价值，并比较公司价值。（NPV核对教材P79勘误。）</p>",
      "answerHtml": "<p class=\"prac-p\">期望现金流1120，r<sub>U</sub>=12%，V<sub>U</sub>=1000、NPV=150（勘误）。债权价值500，到期520；股权到期890/310、价值500，V<sub>L</sub>=1000；股权期望回报20%。</p>"
    },
    {
      "id": "FM-CH04-P02",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-2（p9）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-2（p9）</strong>：两家公司一年后现金流均为1400或900万元（各50%），无风险利率5%；除资本结构外完全相同。无债务公司股权市值990万元；另一家公司以无风险利率借债500万元，股权市值510万元。MM第一定理成立吗？如何利用自制杠杆套利？（假设允许以题设价格交易和卖空。）</p>",
      "answerHtml": "<p class=\"prac-p\">有债公司V<sub>L</sub>=1010，不等于V<sub>U</sub>=990。买无债公司股权990，卖空有债公司股权510及债务500（或等效借款），期初净流入20，未来两状态抵消。</p>"
    },
    {
      "id": "FM-CH04-P05",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-5（p24–25，杠杆资本重整原题）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-5（p24–25，杠杆资本重整原题）</strong>：公司有200万股，每股10元，无债务，收益稳定，所得税率25%。计划借入800万元永久性债务并将全部所得用于瞬时回购股票。此交易提高股价、使股东受益的预期是否现实？求公司价值、股权价值、合理回购价格与股数。比较PPT p25按原价10元回购的计算是否合理。（已收录，待独立训练；用公允价格、充分利用税盾的标准模型。）</p>",
      "answerHtml": "<p class=\"prac-p\">V<sub>U</sub>=2000，税盾=200，V<sub>L</sub>=2200；回购后E=1400。公平市场上预期税盾价值随可信公告计入原股东股份：公告后、回购前价格2200/200=11元，按11回购约72.727万股，剩127.273万股，股价仍11元。PPT按10元回购80万股、剩120万股、股价11.6667的<strong>算术</strong>成立，但公允市场假设下在税盾已知时不应默认旧价10可执行，原股东权益由卖方与留存股东公平分享。题设中交易瞬时完成，按统一公允交易价格分析。</p>"
    },
    {
      "id": "FM-CH04-S02",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "永久固定债务MM",
      "stemHtml": "<p class=\"prac-p\"><strong>永久固定债务MM</strong>：无杠杆公司价值10000万元，举借永久固定无风险债务4000万元，税率25%，利息充分抵税、税盾按债务成本折现。求税盾现值、V<sub>L</sub>、E。</p>",
      "answerHtml": "<p class=\"prac-p\">1000、11000、7000万元。</p>"
    },
    {
      "id": "FM-CH04-S03",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "权重复测",
      "stemHtml": "<p class=\"prac-p\"><strong>权重复测</strong>：D/E=1.5，求D/V、E/V。</p>",
      "answerHtml": "<p class=\"prac-p\">60%、40%。</p>"
    },
    {
      "id": "FM-CH04-P06",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-6（p26–28）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-6（p26–28）</strong>：一年后公司价值为12000或4000万元（各50%，风险完全分散，无风险利率3%）。比较无债务与发行一年后面值5000万元的债务。无税、无破产成本，求各状态债务与股权支付、当前D、E、V<sub>U</sub>、V<sub>L</sub>，验证MM第一定理。</p>",
      "answerHtml": "<p class=\"prac-p\">V<sub>U</sub>=(12000+4000)/2/1.03=7766.99；D状态5000/4000，D=4368.93；E状态7000/0，E=3398.06；V<sub>L</sub>=7766.99。违约本身并非价值损失。</p>"
    },
    {
      "id": "FM-CH04-P07",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-7及续例（p29–31）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-7及续例（p29–31）</strong>：沿用P06，但经营失败时破产损失1000万元，债权人仅获3000万元。求D、E、V<sub>L</sub>与破产成本现值。初始无债、有770万股流通股，若发行上述债务并将筹资款用于公允回购，求公告后及回购完成的股价、回购股数。解释破产成本由谁承担。</p>",
      "answerHtml": "<p class=\"prac-p\">D=4000/1.03=3883.50；E=3398.06；V<sub>L</sub>=7281.55（按未舍入计算）；损失PV=500/1.03=485.44。公告前P=7766.99/770≈10.09，公告后P=7281.55/770≈9.4566；回购约410.67万股（使用未舍入股价），剩约359.33万股，回购后同为约9.4566元。PPT提前舍入造成细微差异。债权人因预期损失降低事前出价，原股东承担预期破产成本现值。</p>"
    },
    {
      "id": "FM-CH04-P09",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-11（p35–36）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-11（p35–36）</strong>：无债务，公司有2000万元超额现金，每年永久FCF=2400万元，无杠杆资本成本12%，1000万股。求初始EV、E、股价；分别比较：(1)分红2000万元；(2)回购2000万元；(3)发行股票额外筹440万元并发放2440万元股利。教学分问：求每股股利、期末E、剩余或新增股数、股价、原股东财富。无税、交易成本、信息不对称，公允价格交易，投资不变。第三种方案假设新股不享受当次股利，按除息价发行。快速变式：原股东分红3000、4000万元分别需要增发多少股？</p>",
      "answerHtml": "<p class=\"prac-p\">初始EV=20000，E=22000，P=22；分红方案DPS=2，E=20000，P=20，原股东财富22；回购90.909万股、余909.091万股，E=20000，P=22；增发融资440，DPS=2.44，E=20000，P=19.56，新股440/19.56≈22.495万股，财富22。变式3000股利：融资1000、股价19、新股52.6316万；4000股利：融资2000、股价18、新股111.111万。</p>"
    },
    {
      "id": "FM-CH04-V03",
      "tier": "B",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "P09大型综合改编（重点收录；用户明确指定）",
      "stemHtml": "<p class=\"prac-p\"><strong>P09大型综合改编（重点收录；用户明确指定）</strong>：完美资本市场，公司每年永久自由现金流1800万元，WACC=10%，超额现金3000万元，债务市场价值3000万元，600万股。投资政策、债务保持不变，所有股票公允交易；允许零碎股。</p><ol class=\"prac-ol\"><li>求初始EV、E、P0。</li><li>分红2400万元，余600万元超额现金留存。求DPS、分红后E、股价、原股东每股财富。</li><li>用全部3000万元回购注销股票。求回购股数、剩余股数、E、P。</li><li>向原股东分红5400万元，资金缺口增发解决，新股不享本次股利。求融资额、DPS、E、P、增发股数、原股东每股财富。</li><li>一位原持100股的股东希望获得400元现金、将剩余财富全部保持为股票资产。分别在第二、三、四问的方案下如何操作？计算最终现金、股数及股票价值，比较财富。</li></ol>",
      "answerHtml": "<p class=\"prac-p\">(1)EV=18000，E=18000，P=30。(2)DPS=4、E=15600、P=26、原股东财富30。(3)回购100万股，余500万股，E=15000，P=30。(4)融资2400、DPS=9、E=15000、P=21、增发114.2857万股，原股东财富30。(5)方案二原持100股、现金400、股票价值2600，无须交易；方案三卖出400/30=13.3333股，余86.6667股，股票2600；方案四获900元股利，买入500/21=23.8095股，保留400元现金，股票价值2600。三者总财富3000，允许零碎股份时精确成立。</p>"
    },
    {
      "id": "FM-CH08-P02",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-2 p10",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-2 p10</strong>：旧设备一年前购置11万元，直线折旧11年，每年折旧1万元，当前市场价5万元；新设备购价15万元，直线折旧10年，期末均无残值；两者剩余使用期均10年。未来每年扣除折旧前经营利润旧2、新4万元；税率25%，机会资本成本10%。假定处置损失当期抵税、无其他CapEx或NWC。求旧账面价值、税后处置收入、期初增量FCF、两设备年度FCF、增量FCF和NPV。</p>",
      "answerHtml": "<p class=\"prac-p\">BV10、税后收入6.25、CF0−8.75、旧FCF1.75、新3.375、增量1.625；NPV=−8.75+1.625(P/A,10%,10)≈1.235，更新。</p>"
    },
    {
      "id": "FM-CH08-P03",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-4 p14–17",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-4 p14–17</strong>：生产线4年，年销售5000万元、制造付现成本1500、营业付现费用900；前期研发及营销费550尚未发生，实施才支付且可当期抵税，设备购置2400，4年直线折旧、计税残值及市场残值均0，不需NWC。股权市值20000、债务市值22000、超额现金2000、r<sub>E</sub>=10%、r<sub>D</sub>=6%、T<sub>c</sub>=25%，项目与公司经营风险相同且持续维持目标净债务比率。求D、EV、权重、WACC、I0、EBITDA/EBIT/折旧/FCF、V<sub>L</sub>及NPV；求新增净债务、若用尽超额现金则实际新增借款、股东可获现金与净财富增量；列持续价值及D<sub>t</sub>。</p>",
      "answerHtml": "<p class=\"prac-p\">D20000、V40000、d=.5、WACC7.25%、r<sub>U8</sub>%；研发营销税后412.5，I0=2812.5；Dep600、EBITDA2600、EBIT2000、FCF2100；V<sub>L</sub>≈7073.18（课件7073.17系舍入），NPV≈4260.68；D0≈3536.59，消耗现金2000时实借1536.59，股东收到724.09且新增股权3536.59，净财富≈4260.68。V<sub>L,0</sub>–4≈7073.18/5485.99/3783.72/1958.04/0；D<sub>t</sub>为一半。</p>"
    },
    {
      "id": "FM-CH08-P04",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-7 p19–24（表8-4）",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-7 p19–24（表8-4）</strong>：制造公司A拟开展软件业务，可比软件公司B的r<sub>E12</sub>%、r<sub>D6</sub>%、D/V40%；C的r<sub>E10</sub>.7%、r<sub>D5</sub>.5%、D/V25%。项目D/V50%、r<sub>D6</sub>%、税率25%，采用持续调整目标杠杆政策且风险匹配。分别估B/C的r<sub>U</sub>，算术平均为A项目r<sub>U</sub>，再算A项目r<sub>E</sub>、WACC。注意题干给的是D/V。用户暂缓重做。</p>",
      "answerHtml": "<p class=\"prac-p\">r<sub>U,B9</sub>.6%、r<sub>U,C9</sub>.4%、r<sub>U,A9</sub>.5%、r<sub>E,A13</sub>%、WACC8.75%。先去杠杆再平均。</p>"
    },
    {
      "id": "FM-CH08-P05",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-9 p31–34（接P03）",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-9 p31–34（接P03）</strong>：使用P03同一项目，求r<sub>U</sub>、V<sub>U</sub>；按各时点持续价值V<sub>L,t</sub>及50%目标比率计算D0–D3，以期初债务算年度TS，选取合适折现率，PV(TS)、V<sub>L</sub>、NPV，并与WACC对照（课件使用已得WACC持续价值）。</p>",
      "answerHtml": "<p class=\"prac-p\">r<sub>U8</sub>%、V<sub>U</sub>=2100(P/A,8%,4)≈6955.47；D0–3≈3536.59/2742.99/1891.86/979.02；TS1–4≈53.05/41.14/28.38/14.69；持续目标杠杆下按8%折现，PV≈117.72；V<sub>L</sub>≈7073.18，NPV≈4260.68（尾差）。</p>"
    },
    {
      "id": "FM-CH08-V01",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-2深度改编：设备更新综合题（今日用户明确要求入库，明日完整重做）",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-2深度改编：设备更新综合题（今日用户明确要求入库，明日完整重做）</strong></p><p class=\"prac-p\">某制造企业考虑更新生产设备。新旧设备均可继续使用4年，金额万元。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>项目</th><th>旧设备</th><th>新设备</th></tr></thead><tbody><tr><td>原始购置成本</td><td>600</td><td>650</td></tr><tr><td>安装费用</td><td>—</td><td>50</td></tr><tr><td>已使用年限</td><td>2</td><td>0</td></tr><tr><td>剩余使用年限</td><td>4</td><td>4</td></tr><tr><td>年折旧额</td><td>100</td><td>待算</td></tr><tr><td>当前市场价值</td><td>320</td><td>—</td></tr><tr><td>第4年末预计市场变现价值</td><td>40</td><td>100</td></tr><tr><td>第4年末税法账面价值</td><td>0</td><td>0</td></tr><tr><td>年收入</td><td>500</td><td>840</td></tr><tr><td>年付现经营成本</td><td>300</td><td>440</td></tr><tr><td>期初净营运资本需求</td><td>50</td><td>90</td></tr></tbody></table></div><p class=\"prac-p\">新设备安装入原值、直线折旧、<strong>税法规定的预计净残值为0</strong>（与市场变现价值区分，以前题干表述已更正）。公司此前可研费25已支付且不论决策均不可收回；使用新设备占用可出租闲置场地，每年放弃税前租金20；替代其他产品使每年税前经营利润减少30（均为现金性损失）；新设备第2年末额外投入NWC20；第4年末两个方案NWC均全部收回。经营期间无其他CapEx。税率25%，处置损失与相关支出可当期抵税。r<sub>f4</sub>%，市场期望收益率9%，项目资产β1.2；公司债券YTM9%、违约概率5%、相对承诺收益率损失40个百分点，按课件一期模型。项目估值暂按无杠杆。</p><ol class=\"prac-ol\"><li>求旧设备当前税法账面价值、税后变现收入、新设备计税原值与年折旧、初始增量NWC及总CF0。</li><li>判断可研费、租金、其他产品损失是否计入；求增量EBITDA、增量EBIT、增量折旧税盾、未调整营运资本及期末处置的年度增量FCF。</li><li>求第4年末税后处置差额、增量NWC收回额，并列0–4年完整增量现金流。</li><li>求r<sub>U</sub>、r<sub>D</sub>及课件标准口径税后r<sub>D</sub>，选正确折现率。</li><li>计算NPV，列IRR方程（无需求根），判断设备更新。</li></ol>",
      "answerHtml": "<p class=\"prac-p\">BV400，税后变现320−(320−400)×25%=340；入账700、Dep175；ΔNWC40，CF0=−700+340−40=−400。25沉没不计，20机会成本与30负外部性为每年税前经营损失；ΔEBITDA=340−140−20−30=150，ΔDep=75，ΔEBIT=75，税盾18.75，年度FCF=75×.75+75=131.25；末期新/旧税后售价75/30，差45；NWC增量收回60。CF0–4=−400/131.25/111.25/131.25/236.25. r<sub>U</sub>=4%+1.2×(9%−4%)=10%；r<sub>D</sub>=9%−5%×40%=7%，税后5.25%。NPV=−400+131.25/1.1+111.25/1.1²+131.25/1.1³+236.25/1.1⁴≈71.23，更新；IRR方程将1.1换成1+IRR并令0。</p>"
    },
    {
      "id": "FM-CH08-V02",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-4/8-9同源改编：WACC与APV双路径（新题，12-25晨起首题，未作答）",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-4/8-9同源改编：WACC与APV双路径（新题，12-25晨起首题，未作答）</strong></p><p class=\"prac-p\">某企业准备建设一条两年期生产线，项目风险与现有业务相同。所有金额万元，现金流在期末发生，税率25%，有充分应税利润。公司维持按市场价值计算的50%目标净债务比率，债务随项目持续价值持续调整；仅考虑利息税盾的融资影响。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>经营及投资数据</th><th>金额</th></tr></thead><tbody><tr><td>每年销售收入</td><td>2000</td></tr><tr><td>每年制造付现成本</td><td>400</td></tr><tr><td>每年其他付现营业费用</td><td>120</td></tr><tr><td>前期研发及营销费用（尚未发生，仅在立项后支付，可立即抵税）</td><td>400</td></tr><tr><td>设备购置成本</td><td>800</td></tr><tr><td>设备寿命（直线法）</td><td>2年</td></tr><tr><td>税法预计净残值、期末市场变现价值</td><td>均为0</td></tr><tr><td>初始及运营期净营运资本需求</td><td>0</td></tr><tr><td>资本结构</td><td>金额或比率</td></tr><tr><td>---</td><td>---:</td></tr><tr><td>股权市值</td><td>1000</td></tr><tr><td>债务市值</td><td>1200</td></tr><tr><td>超额现金</td><td>200</td></tr><tr><td>股权资本成本</td><td>14%</td></tr><tr><td>税前债务资本成本</td><td>8%</td></tr><tr><td>所得税税率</td><td>25%</td></tr></tbody></table></div><p class=\"prac-p\"><strong>A. FCF共同基础</strong>：计算税后前期费用、FCF0、年折旧、年度EBITDA、EBIT、税后经营利润及FCF（用EBIT/EBITDA两式交叉核验）。</p><p class=\"prac-p\"><strong>B. WACC路径</strong>：求净债务、经营资产价值、E/V与D/V；求r<sub>U</sub>及WACC；以WACC计算项目价值及NPV。列t0/t1/t2在当期现金流支付后的持续价值（t0为初始投资完成后、经营现金流尚未发生）。</p><p class=\"prac-p\"><strong>C. APV路径</strong>：求V<sub>U</sub>；依据目标债务比率及持续价值求D0、D1、D2；按期初债务求第1/2年利息及税盾，说明折现率选择及风险依据；求税盾PV、V<sub>L</sub>及NPV，核对B路径。</p><p class=\"prac-p\"><strong>D. 辨析</strong>：两法为什么一致？若题设改为事先签合同规定相同的预计D0、D1而不随项目价值调整（税盾风险与债务相同），税盾折现率应如何变？不必重新算该情景的WACC或NPV。</p><p class=\"prac-p\">提示：可保留年金系数或两位小数，不要求手工复杂求根；两种路径使用相同现金流、融资假设。该同题对照先借WACC算持续价值，作为理解验证；后续再解释独立反推。</p>",
      "answerHtml": "<p class=\"prac-p\">A：前期费税后300，FCF0=−1100，Dep400；EBITDA1480，EBIT1080，税后经营利润810，FCF=810+400=1210；另一式1480×.75+400×.25=1210。B：净D1000、E1000、V2000，各权重50%；r<sub>U</sub>=11%，WACC=10%；V<sub>L</sub>=1210/1.1+1210/1.1²=2100，NPV=1000；V<sub>L,0</sub>/1/2=2100/1100/0。C：V<sub>U</sub>=1210/1.11+1210/1.11²≈2072.1532；D0/1/2=1050/550/0，利息84/44，税盾21/11；r<sub>TS</sub>=11%（持续目标杠杆，税盾风险同项目），PV=21/1.11+11/1.11²≈27.8468；V<sub>L</sub>=2100，NPV=1000。D：WACC通过较低折现率体现税盾，APV单独计税盾；预定合同债务且风险同债务时用r<sub>D</sub>=8%，不能沿用持续目标杠杆WACC假设。</p>"
    },
    {
      "id": "FM-CH08-S02",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "一年债券三组独立：(a)y10%、p4%、L50%；…",
      "stemHtml": "<p class=\"prac-p\">一年债券三组独立：(a)y10%、p4%、L50%；(b)y12%、p10%、L30%；(c)y15%、p5%、L60%。求违约状态收益、r<sub>D</sub>、税后r<sub>D</sub>（T<sub>c25</sub>%）。</p>",
      "answerHtml": "<p class=\"prac-p\">(a)−40%、8%、6%；(b)−18%、9%、6.75%；(c)−45%、12%、9%。</p>"
    },
    {
      "id": "FM-CH08-S04",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "项目初投800、NPV400、d40%；另一个项目初…",
      "stemHtml": "<p class=\"prac-p\">项目初投800、NPV400、d40%；另一个项目初投600、NPV1000、d50%。无可用超额现金，融资公允。分别求V<sub>L</sub>、ΔD、股东净投入或收到现金、新增股权价值、净财富增量。</p>",
      "answerHtml": "<p class=\"prac-p\">1200/480/投入320/720/400；1600/800/收到200/800/1000。</p>"
    },
    {
      "id": "FM-CH08-S05",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "可比B D/V30%、r_E14%、r_D6%；项目…",
      "stemHtml": "<p class=\"prac-p\">可比B D/V30%、r<sub>E14</sub>%、r<sub>D6</sub>%；项目A D/V50%、r<sub>D8</sub>%、T<sub>c25</sub>%，经营风险相同及持续目标杠杆。r加权求r<sub>U</sub>、r<sub>E</sub>、WACC。β加权同题：B股权β2、债务β0.4；A债务β0.8；r<sub>f4</sub>%、r<sub>M9</sub>%，求资产β、项目股权β、r<sub>E</sub>/r<sub>D</sub>/WACC，并核对。</p>",
      "answerHtml": "<p class=\"prac-p\">r<sub>U11</sub>.6%、r<sub>E15</sub>.2%、WACC10.6%；β_U1.52、β_E2.24、r<sub>D8</sub>%、r<sub>E15</sub>.2%、WACC10.6%。</p>"
    },
    {
      "id": "FM-CH08-S07",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "项目I0=1000、连续3年每年FCF500，r_U…",
      "stemHtml": "<p class=\"prac-p\">项目I0=1000、连续3年每年FCF500，r<sub>U10</sub>%、r<sub>D6</sub>%、T<sub>c25</sub>%。预先设定D0/1/2/3=600/400/200/0，税盾可充分实现且风险同债务。求V<sub>U</sub>，各期TS及PV、V<sub>L</sub>、NPV。辨析：如果D0/1/2只是按固定目标比率持续调整政策估计的期望值，税盾折现率如何变？</p>",
      "answerHtml": "<p class=\"prac-p\">V<sub>U</sub>≈1243.43；TS1/2/3=9/6/3；按r<sub>D6</sub>%折现PV≈16.35；V<sub>L</sub>≈1259.78，NPV≈259.78；持续目标杠杆模型下用r<sub>U10</sub>%，且若政策改变价值需一致估计，不能自动认为其他数值不变。</p>"
    },
    {
      "id": "FM-CH08-S08",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "辨析：已支付不可收回研发费100；项目获批才支付研发…",
      "stemHtml": "<p class=\"prac-p\">辨析：已支付不可收回研发费100；项目获批才支付研发费80；项目占用闲置设备放弃税后变现60；无论是否实施都必须支付咨询费20。判断相关成本。若无项目租金100、实施项目租金130，增量EBITDA扣多少？</p>",
      "answerHtml": "<p class=\"prac-p\">第一、四项无增量；第二纳入80税前费用（若可抵税再税后化），第三纳入税后机会成本60；租金增量30。</p>"
    },
    {
      "id": "FM-CH08-R07",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "D0=4000、rD6%、rU8%、税25%；自由现…",
      "stemHtml": "<p class=\"prac-p\">D0=4000、rD6%、rU8%、税25%；自由现金流增长3%，永久固定债务额，求年度税盾、税盾增长率、折现率、现值。</p>",
      "answerHtml": "<p class=\"prac-p\">TS60、g<sub>TS0</sub>、r<sub>D6</sub>%、PV1000</p>"
    },
    {
      "id": "FM-CH08-R08",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "D0=4000、rD6%、rU8%、税25%；自由现…",
      "stemHtml": "<p class=\"prac-p\">D0=4000、rD6%、rU8%、税25%；自由现金流增长4%，分别在固定永久D、持续目标杠杆政策下求税盾现值。</p>",
      "answerHtml": "<p class=\"prac-p\">固定1000、目标60/(.08−.04)=1500。</p>"
    },
    {
      "id": "FM-CH08-R09",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（同类辨析）",
      "stemHtml": "<p class=\"prac-p\"><strong>（同类辨析）</strong>：D0=5000、T20%、r<sub>D5</sub>%、r<sub>U9</sub>%、自由现金流g4%。分别固定永久D与持续目标杠杆，列折现率、税盾增长率、PV(TS)。</p>",
      "answerHtml": "<p class=\"prac-p\">固定r<sub>D5</sub>%、g0、PV=50/.05=1000；目标r<sub>U9</sub>%、g4%、PV=50/(.09−.04)=1000。</p>"
    },
    {
      "id": "FM-CH08-R10",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "（有限期）",
      "stemHtml": "<p class=\"prac-p\"><strong>（有限期）</strong>：合同预设三年期初D=6000、4000、2000，第三年末偿清，r<sub>D5</sub>%、r<sub>U9</sub>%、T20%。求三个年度税盾、折现率及总现值。</p>",
      "answerHtml": "<p class=\"prac-p\">60/40/20，r<sub>D5</sub>%，PV=60/1.05+40/1.05²+20/1.05³≈110.70。</p>"
    },
    {
      "id": "R2-05",
      "tier": "B",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "I0=7500、每年FCF800永续不变、rU10%…",
      "stemHtml": "<p class=\"prac-p\">R2-05（FM-CH08-R10综合变式）：I0=7500、每年FCF800永续不变、rU10%、无风险rD5%、T20%，第1/2/3年初预设债务6000/4000/2000，第四年及以后0，充分抵税，税盾与债务风险相同；求VU、三年税盾、PV、VL、NPV（万元）。</p>",
      "answerHtml": "<p class=\"prac-p\">VU8000；60/40/20；PV110.70；VL8110.70；NPV610.70。</p>"
    },
    {
      "id": "FM-CH12-S01",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "买入Put，K50、权利金4，S_T=35/50/6…",
      "stemHtml": "<p class=\"prac-p\">买入Put，K50、权利金4，S<sub>T</sub>=35/50/65，求各到期收益、净利润。</p>",
      "answerHtml": "<p class=\"prac-p\">15/11、0/−4、0/−4。</p>"
    },
    {
      "id": "FM-CH12-S02",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "K100，S_T=80/100/130，分别求长Ca…",
      "stemHtml": "<p class=\"prac-p\">K100，S<sub>T</sub>=80/100/130，分别求长Call、长Put到期收益。另判断Put在S80/120是否行权。</p>",
      "answerHtml": "<p class=\"prac-p\">0/20、0/0、30/0；Put在80行权、120不行权。</p>"
    },
    {
      "id": "FM-CH12-S03",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "延续S02，C0=5、P0=8，求长Call、长Pu…",
      "stemHtml": "<p class=\"prac-p\">延续S02，C0=5、P0=8，求长Call、长Put净利润。</p>",
      "answerHtml": "<p class=\"prac-p\">−5/12、−5/−8、25/−8。</p>"
    },
    {
      "id": "FM-CH12-S04",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "Put K100、P0=8、S_T95，是否行权、收…",
      "stemHtml": "<p class=\"prac-p\">Put K100、P0=8、S<sub>T95</sub>，是否行权、收益与利润？另卖出同Put，S<sub>T70</sub>/95/120时收益与利润？两种长头寸均权利金8，求盈亏平衡。</p>",
      "answerHtml": "<p class=\"prac-p\">行权、5、−3；卖方−30/−22、−5/3、0/8；108/92。</p>"
    },
    {
      "id": "FM-CH12-S06",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "单期Put S0=100、Su120、Sd80、K1…",
      "stemHtml": "<p class=\"prac-p\">单期Put S0=100、Su120、Sd80、K100、r5%，先列复制方程，求Δ/B/V。</p>",
      "answerHtml": "<p class=\"prac-p\">终端0/20，Δ−.500、B57.14、V7.14。</p>"
    },
    {
      "id": "FM-CH12-S07",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "单期Put S0=50、Su70、Sd40、K60、…",
      "stemHtml": "<p class=\"prac-p\">单期Put S0=50、Su70、Sd40、K60、r5%，先识图再定价；变式S0=100、Su130、Sd90、K110、r5%独立计算。</p>",
      "answerHtml": "<p class=\"prac-p\">终端0/20，Δ−.667、B44.44、V11.11；变式终端0/20，Δ−.500、B61.90、V11.90。</p>"
    },
    {
      "id": "FM-CH12-S08",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "单期Put S0=80、Su100、Sd60、K90…",
      "stemHtml": "<p class=\"prac-p\">单期Put S0=80、Su100、Sd60、K90、r5%，画树并定价。</p>",
      "answerHtml": "<p class=\"prac-p\">0/30；Δ−.750、B71.43、V11.43。</p>"
    },
    {
      "id": "FM-CH12-P04",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "一时期Call：S0=30、Su=36、Sd=26、…",
      "stemHtml": "<p class=\"prac-p\">一时期Call：S0=30、Su=36、Sd=26、K=30、r=3%。用复制组合算Δ、B和期权价格；若报价2.9或2.8元分别构造套利。再用风险中性概率检验定价。</p>",
      "answerHtml": "<p class=\"prac-p\">Δ=.6，B=−15.1456，C≈2.85；风险中性上涨概率.49；2.9高估卖Call买复制组合，2.8低估反向。</p>"
    },
    {
      "id": "FM-CH12-P05",
      "tier": "B",
      "chapter": "第12章 金融期权定价",
      "chapterShort": "第12章",
      "title": "S0=6，两年内每年上涨2.5或下跌2，不分股利，r…",
      "stemHtml": "<p class=\"prac-p\">S0=6，两年内每年上涨2.5或下跌2，不分股利，rf年利率3%，欧式Call执行价7，到期两年。画二叉树并用风险中性概率定价。</p>",
      "answerHtml": "<p class=\"prac-p\">各节点概率按当地股价计算，不因每期绝对涨跌相同而强制相同概率；到期支付4、0、0，倒推。</p>"
    },
    {
      "id": "FM-CH13-S01",
      "tier": "B",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "自研基础",
      "stemHtml": "<p class=\"prac-p\"><strong>自研基础</strong>：1000万元滚动短期贷款，当前基准4%、息差1%；一年后基准6%、息差0.5%。分别求借款利率，解释信用改善但利率上升。</p>",
      "answerHtml": "<p class=\"prac-p\">5%、6.5%；基准+2个百分点、息差−0.5个百分点，净升1.5个百分点。</p>"
    },
    {
      "id": "FM-CH13-P03",
      "tier": "B",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "珠宝商三个月后需5000克铂金，买入三个月期货，单价…",
      "stemHtml": "<p class=\"prac-p\">珠宝商三个月后需5000克铂金，买入三个月期货，单价230元；到期现货价分别224、245元。计算期货盈亏、现货购买支出和净购置成本。</p>",
      "answerHtml": "<p class=\"prac-p\">期货−30000或+75000；两种净成本均1150000元。</p>"
    },
    {
      "id": "FM-CH13-P04",
      "tier": "B",
      "chapter": "第13章 衍生金融工具与风险管理",
      "chapterShort": "第13章",
      "title": "S0=10元，3个月期货价10.25或10.05，借…",
      "stemHtml": "<p class=\"prac-p\">S0=10元，3个月期货价10.25或10.05，借贷APR6%每季度计息，无股利。分别构造套利并求无套利期货价。</p>",
      "answerHtml": "<p class=\"prac-p\">无套利10.15；分别正向/反向套利，每股0.1元。</p>"
    },
    {
      "id": "FM-CH01-P08",
      "tier": "C",
      "chapter": "第1章 一价定律与财务决策",
      "chapterShort": "第1章",
      "title": "例1-9（p53）",
      "stemHtml": "<p class=\"prac-p\"><strong>例1-9（p53）</strong></p><p class=\"prac-p\">汽车制造商突然宣布召回存在刹车缺陷的汽车，未来10年预期自由现金流每年少2000万元。流通股份8000万股，无债务，股权资本成本8%，消息完全出乎市场预期。若折现率不变，股价应下降多少？延伸：若此前该损失已被准确预期、充分定价，发布时是否再次因同一损失下跌同样金额？</p>",
      "answerHtml": "<p class=\"prac-p\">ΔV=−2000×[1−1.08^(−10)]/0.08≈−13420.16万元；无债务且股本不变，ΔP=−13420.16/8000≈−1.68元/股。此前充分预期并定价则不因同一信息再跌同额。</p>"
    },
    {
      "id": "FM-CH02-S03",
      "tier": "C",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "三年收益率20%、−10%、30%，初始10000元…",
      "stemHtml": "<p class=\"prac-p\">三年收益率20%、−10%、30%，初始10000元；求算术平均、第三年终值、CAGR。</p>",
      "answerHtml": "<p class=\"prac-p\">13.333%，14040元，(1.404)^(1/3)−1≈11.975%。</p>"
    },
    {
      "id": "FM-CH02-S04",
      "tier": "C",
      "chapter": "第2章 投资组合理论",
      "chapterShort": "第2章",
      "title": "波动率固定，IID样本容量25增加至100，均值标准…",
      "stemHtml": "<p class=\"prac-p\">波动率固定，IID样本容量25增加至100，均值标准误变为原来的多少？</p>",
      "answerHtml": "<p class=\"prac-p\">1/2。</p>"
    },
    {
      "id": "FM-CH04-P08",
      "tier": "C",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "例4-9（p34）",
      "stemHtml": "<p class=\"prac-p\"><strong>例4-9（p34）</strong>：一年后公司价值100、150或191万元（各1/3），风险可分散、β=0、无风险利率5%，债务违约时损失20%资产价值。忽略税收。求：(1)无杠杆价值；(2)一年后到期面值125万元零息债券现价及YTM；(3)股权现价与公司总价值；(4)破产成本现值；(5)初始无债、5.6万股时股价；(6)宣布发债并回购时股价。</p>",
      "answerHtml": "<p class=\"prac-p\">(1)V<sub>U</sub>=140；(2)D=(80+125+125)/3/1.05=104.7619，YTM=125/D−1≈19.3182%；(3)E=(0+25+66)/3/1.05≈28.8889，V<sub>L</sub>≈133.6508；(4)PV(cost)=20/3/1.05≈6.3492；(5)25元；(6)133.6508/5.6≈23.8662元。注意到期收益率≠预期收益率。</p>"
    },
    {
      "id": "FM-CH04-S04",
      "tier": "C",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "税收客户效应",
      "stemHtml": "<p class=\"prac-p\"><strong>税收客户效应</strong>：A股利/资本利得税率40%/20%，B为15%/15%，C为10%/20%。求有效股利税率，判断税收偏好。若所有投资者均具有相同的一对税率，税收客户效应是否存在？是否意味着现金股利没有税收劣势？</p>",
      "answerHtml": "<p class=\"prac-p\">A25%，B0，C−12.5%；A偏资本利得，B无税收差异，C偏现金股利。投资者之间税率组合相同，则无差异化税收偏好，但相同的两类税率仍可能彼此不相等，故仍可能存在股利税收劣势。</p>"
    },
    {
      "id": "FM-CH04-S05",
      "tier": "C",
      "chapter": "第4章 税收与资本结构",
      "chapterShort": "第4章",
      "title": "股利平滑与现金持有简答（两问独立）",
      "stemHtml": "<p class=\"prac-p\"><strong>股利平滑与现金持有简答（两问独立）</strong>：(a)公司因一次性出售资产净利润从1亿元升至3亿元，预计翌年恢复1亿元，是否宜大幅增加常规股利？解释。(b)所有正NPV项目已经实施、超额现金较高、未来融资困难较小、治理差且管理层有盲目扩张倾向。分析分配现金与保留现金的权衡。</p>",
      "answerHtml": "<p class=\"prac-p\">(a)一次性利润不代表持续盈利增长，避免提高常规股利后被迫削减及负面信号；可考虑一次性特别股利。(b)融资成本节约的边际收益低，过高现金加剧过度投资与代理成本，存在潜在税负，分配超额现金更符合股东价值最大化。信号效应不保证股价或企业形象一定上升。</p>"
    },
    {
      "id": "FM-CH08-P01",
      "tier": "C",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "例8-1 p5",
      "stemHtml": "<p class=\"prac-p\"><strong>例8-1 p5</strong>：10公斤发酵2个月奶酪可立即售52元/公斤，或继续发酵到9个月卖4公斤（62元/公斤）、15个月卖4公斤（70元/公斤）、24个月卖2公斤（78元/公斤）。以当前时点为0，列现金流和月IRR方程。变式：以前生产成本300元已支出不可收回，期初现金流是否变化？</p>",
      "answerHtml": "<p class=\"prac-p\">CF0=−520；7/13/22月=248/280/156；0=−520+248/(1+IRR)^7+280/(1+IRR)^13+156/(1+IRR)^22；月IRR≈2.21%。300为沉没成本，仍−520。</p>"
    },
    {
      "id": "FM-CH08-S06",
      "tier": "C",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "A收入1000、变动成本600、固定200；B收入1…",
      "stemHtml": "<p class=\"prac-p\">A收入1000、变动成本600、固定200；B收入1000、变动成本200、固定600，均无债务。销量下降10%，价格/单位变动成本/固定成本不变。求新EBIT、变动前与变动后DOL，并解释经营风险。</p>",
      "answerHtml": "<p class=\"prac-p\">新EBIT160/120；原DOL2/4，变动后2.25/6；B固定成本占比更大，经营杠杆高。</p>"
    },
    {
      "id": "FM-CH08-P06",
      "tier": "C",
      "chapter": "第8章 资本结构与资本预算",
      "chapterShort": "第8章",
      "title": "项目年收入130万元、年成本50万元，均永续；无风险…",
      "stemHtml": "<p class=\"prac-p\">项目年收入130万元、年成本50万元，均永续；无风险5%，市场期望10%。先假定成本全为变动成本、项目β=1，求项目价值；再假定收入β仍为1、成本全为固定成本，求项目价值及资产β。</p>",
      "answerHtml": "<p class=\"prac-p\">变动成本情形价值80/.10=800万元；固定成本情形收入现值130/.10=1300，成本现值50/.05=1000，净价值300，资产β=1300/300≈4.333（按课件固定成本无风险假设）。</p>"
    }
  ]
};
