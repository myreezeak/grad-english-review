// Auto-generated from 高级财务管理_背诵库.md & 第12章_金融期权定价_考点总结.md
// Run: node scripts/build_finance_data.mjs
window.FINANCE_REVIEW_DATA = {
  "meta": {
    "courseName": "高级财务管理",
    "examDate": "2027-01-05",
    "updatedAt": "2026-12-26",
    "sourceFile": "高级财务管理_背诵库.md + 第12章考点总结.md",
    "totalItems": 16,
    "shortCount": 15,
    "essayCount": 1
  },
  "items": [
    {
      "id": "fin-1-1",
      "code": "1-1",
      "chapter": "第一章《一价定律与财务决策》",
      "chapterShort": "第一章",
      "title": "科学研究纲领方法论及对财务理论的启示",
      "ref": "教材 P4",
      "examType": "简答（高概率）/ 论述候选（剩 1 空位）",
      "category": "short",
      "highProb": true,
      "alsoEssay": true,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">四部分构成（图 1-1）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">硬核</strong>：最基本的理论假设，构成纲领的基础和核心。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">保护带</strong>：由辅助性假设组成，可通过更改来适应反驳并解释新旧事实。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">反面启示规则</strong>：消极规定，禁止把反驳指向硬核，而是转向保护带，通过调整保护带来保护硬核。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">正面启示规则</strong>：积极规定，通过增加、精简或完善辅助性假设来发展整个纲领。（调整后能预言和解释更多经验事实的，即为进步的研究纲领。）</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">对财务管理理论的启示（图下第一段）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>完美市场下的<strong class=\"kw\" tabindex=\"0\" role=\"button\">无套利原理（一价定律）</strong>及其推论构成财务管理的<strong class=\"kw\" tabindex=\"0\" role=\"button\">硬核</strong>和<strong class=\"kw\" tabindex=\"0\" role=\"button\">后继理论延伸的本源</strong>；</li><li>在<strong class=\"kw\" tabindex=\"0\" role=\"button\">保护带和反面启示规则</strong>的保护下，形成稳固的财务决策分析框架；</li><li>依据<strong class=\"kw\" tabindex=\"0\" role=\"button\">正面启示规则</strong>，在完美市场基准上<strong class=\"kw\" tabindex=\"0\" role=\"button\">逐步放宽假设，考虑市场摩擦和行为心理因素</strong>，使理论更贴近现实、更具解释力。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">经典理论局限与演进（图下第二段）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>经典财务理论依赖高度简化假设（无信息不对称、完全理性、无交易成本/税收/破产成本等），至少忽略了<strong class=\"kw\" tabindex=\"0\" role=\"button\">信息不对称</strong>和<strong class=\"kw\" tabindex=\"0\" role=\"button\">交易成本</strong>两大因素；</li><li>这会引发<strong class=\"kw\" tabindex=\"0\" role=\"button\">利益冲突</strong>（如逆向选择/道德风险引起的<strong class=\"kw\" tabindex=\"0\" role=\"button\">委托—代理冲突</strong>、现金流索取权与控制权不对称引起的<strong class=\"kw\" tabindex=\"0\" role=\"button\">大股东剥夺</strong>），且参与者存在<strong class=\"kw\" tabindex=\"0\" role=\"button\">非理性行为</strong>；</li><li>因此后续研究逐步放宽假设，引入<strong class=\"kw\" tabindex=\"0\" role=\"button\">契约、权利等内生性概念</strong>，以更合理地解释财务现象。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-1-2",
      "code": "1-2",
      "chapter": "第一章《一价定律与财务决策》",
      "chapterShort": "第一章",
      "title": "一价定律的内涵",
      "ref": "教材 P5 + P7 三段",
      "examType": "简答（高概率）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">套利与无套利原理（P5）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">套利</strong>：利用同一商品在不同市场的价格差别买卖获利的行为；更一般地，不承担风险、不投入资金即可获利（<span class=\"math-inline\">NPV&gt;0</span>）的情形为<strong class=\"kw\" tabindex=\"0\" role=\"button\">套利机会</strong>。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">无套利原理</strong>：市场一出现套利机会，投资者就会竞相交易直至价格调整、套利机会消失，即<strong class=\"kw\" tabindex=\"0\" role=\"button\">不存在零成本赚取无风险回报的投资方式</strong>。<strong class=\"kw\" tabindex=\"0\" role=\"button\">允许存在套利可能的价格不可能是市场均衡的结果</strong>。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">一价定律定义（P7 第一段）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>若同一投资机会在两个竞争市场价格不同，投资者会低买高卖促使价格趋同，价差不会长久存在。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">一价定律</strong>：<strong class=\"kw\" tabindex=\"0\" role=\"button\">如果同一投资机会同时在不同的竞争市场上交易，则其在所有市场上的交易价格必然相同。</strong></li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">对金融证券估值的意义（P7 第二段）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>任何金融证券都可视为对未来现金流的要求权。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">核心结论</strong>：若能以另一种方法再造其未来现金流，<strong class=\"kw\" tabindex=\"0\" role=\"button\">证券的价格必定等于其再造成本</strong>；在竞争市场上，<strong class=\"kw\" tabindex=\"0\" role=\"button\">现金流的现值等于再造该现金流的成本</strong>。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-1-4",
      "code": "1-4",
      "chapter": "第一章《一价定律与财务决策》",
      "chapterShort": "第一章",
      "title": "风险溢价与“不应孤立地评价证券的风险”",
      "ref": "教材 P22–P24",
      "examType": "简答（高概率）/ 计算题压轴解释小问",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">风险溢价的定义（P22、式 1.6）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">风险溢价</strong>是风险厌恶型投资者为补偿承担证券风险而要求的额外回报：</li></ul><div class=\"math-block\">r<sub>s</sub> = r<sub>f</sub> + <span class = \"m-text\">投资的风险溢价</span></div><ul class=\"point-sublist\"><li>计算风险现金流现值时，不能用无风险利率，必须用“无风险利率 + 适当风险溢价”折现期望现金流。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">核心原理——不应孤立地评价证券的风险（P24 必背原话）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">不应孤立地评价证券的风险</strong>。即使证券的回报率变动非常大，如果这种变动能够以某种方式抵消投资者面临的其他风险，那么该证券将<strong class=\"kw\" tabindex=\"0\" role=\"button\">减少而非增加</strong>投资者的风险。</li><li>只有<strong class=\"kw\" tabindex=\"0\" role=\"button\">相对于投资者面临的其他风险</strong>时，才可正确评估风险；即对证券风险的评估，<strong class=\"kw\" tabindex=\"0\" role=\"button\">必须与经济中其他投资（市场指数）的波动相联系</strong>。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">顺周期 vs 逆周期（解释证券 A/B 价格截然不同、为什么愿买负风险溢价证券）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">顺周期（正风险溢价）</strong>：证券回报率越趋于随总体经济和市场指数<strong class=\"kw\" tabindex=\"0\" role=\"button\">同向变动</strong>（如证券 A 仅在经济强劲时给收益），越放大风险，<strong class=\"kw\" tabindex=\"0\" role=\"button\">风险溢价越高</strong>、价格越低。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">逆周期（负风险溢价）</strong>：证券回报率与市场指数<strong class=\"kw\" tabindex=\"0\" role=\"button\">反向变动</strong>（如证券 B 在经济衰退、投资者最缺钱的逆境中给收益），相当于抵御衰退的<strong class=\"kw\" tabindex=\"0\" role=\"button\">保险单</strong>，可消除市场波动风险，因此<strong class=\"kw\" tabindex=\"0\" role=\"button\">风险溢价为负</strong>，风险厌恶投资者愿意接受低于无风险利率（甚至为负）的期望回报率，价格反而更高。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-2-1",
      "code": "2-1",
      "chapter": "第二章《投资组合理论》",
      "chapterShort": "第二章",
      "title": "资本市场线（图 2-3）含义与分离定理",
      "ref": "教材 P47",
      "examType": "简答 / 画图解释小问",
      "category": "short",
      "highProb": false,
      "alsoEssay": false,
      "prompt": "",
      "diagram": "cml",
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">资本市场线（CML）定义（图 2-3）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>横轴为波动率、纵轴为期望回报率；由<strong class=\"kw\" tabindex=\"0\" role=\"button\">无风险投资点</strong>出发，与<strong class=\"kw\" tabindex=\"0\" role=\"button\">风险投资有效边界</strong>相切于<strong class=\"kw\" tabindex=\"0\" role=\"button\">切点组合（市场组合）</strong>的直线，即为包含无风险投资的有效边界。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">核心含义与分离定理（P47 图下第一段）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>一旦包含无风险投资，<strong class=\"kw\" tabindex=\"0\" role=\"button\">所有有效投资组合都是无风险资产与切点组合的组合</strong>（除切点组合外，其他仅由风险资产构成的组合均非有效）。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">分离定理</strong>：最优风险投资组合（切点组合）<strong class=\"kw\" tabindex=\"0\" role=\"button\">与投资者的风险偏好无关</strong>，所有投资者都应投资切点组合。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">风险偏好的作用</strong>：仅决定在切点组合与无风险资产之间的资金配置比例（即在 CML 上所处的位置）——保守者靠近无风险投资（贷出资金），冒进者靠近切点组合甚至卖空无风险资产（借入资金）以超越切点组合。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-4-2",
      "code": "4-2",
      "chapter": "第四章《税收与资本结构》",
      "chapterShort": "第四章",
      "title": "杠杆资本重整提高预期 EPS，为什么股价不会上升？",
      "ref": "教材 P85–P87",
      "examType": "简答（高概率）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">概念与表面现象</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">杠杆资本重整</strong>是指无杠杆公司通过借债并同时回购等额本公司股票注销，仅改变资本结构而不改变资金总量。</li><li>通常情况下，财务杠杆会减少流通股股数，使<strong class=\"kw\" tabindex=\"0\" role=\"button\">预期每股收益（EPS）上升</strong>。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">股价不变的核心原因（必写！）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">证券交易本身不创造价值</strong>：在完美资本市场下，只要证券被公允定价，借债并回购股票交易的 <span class=\"math-inline\">NPV = 0</span>，不能为股东创造额外价值（MM 第一定理，<span class=\"math-inline\">V<sub>L</sub> = V<sub>U</sub></span>）。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">EPS 风险上升与折现率同步提高</strong>：引入杠杆后，EBIT 相同幅度的波动会引起 EPS 更大幅度的波动（财务风险加大）；根据 <strong class=\"kw\" tabindex=\"0\" role=\"button\">MM 第二定理</strong> <span class=\"math-inline\">r<sub>E</sub> = r<sub>U</sub> + <span class = \"m-frac\"><span class = \"m-num\">D</span><span class = \"m-den\">E</span></span>(r<sub>U</sub> - r<sub>D</sub>)</span>，股东要求的<strong class=\"kw\" tabindex=\"0\" role=\"button\">股权资本成本（折现率 <span class=\"math-inline\">r<sub>E</sub></span>）同步上升</strong>。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">两效应相互抵消</strong>：预期 EPS 的增加恰好仅用于补偿股东额外承担的风险，与折现率 <span class=\"math-inline\">r<sub>E</sub></span> 的上升<strong class=\"kw\" tabindex=\"0\" role=\"button\">相互抵消</strong>，因此股价（<span class=\"math-inline\">P<sub>0</sub> = <span class = \"m-text\">EPS</span>/r<sub>E</sub></span>）保持不变。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">延伸推论（P87 加分句）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>因此不能简单用 <strong class=\"kw\" tabindex=\"0\" role=\"button\">EPS</strong> 或 <strong class=\"kw\" tabindex=\"0\" role=\"button\">市盈率（P/E）</strong> 来比较不同资本结构公司的优劣，而应优先使用企业价值与 <strong class=\"kw\" tabindex=\"0\" role=\"button\">EBIT（或 EBITDA）</strong> 的比率。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-4-5",
      "code": "4-5",
      "chapter": "第四章《税收与资本结构》",
      "chapterShort": "第四章",
      "title": "MM 股利（政策）无关论与“股票价值=未来股利现值”是否矛盾？",
      "ref": "教材 P102",
      "examType": "简答（高概率）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">MM 股利（政策）无关论定义</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>在完美资本市场中，<strong class=\"kw\" tabindex=\"0\" role=\"button\">保持公司的投资政策不变</strong>，股利政策选择是无关的，不会影响公司的初始股价。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">结论：并不矛盾（核心解释）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">当期与未来股利相互抵消</strong>：公司通过股票回购或发行新股改变当期股利分配，但这种选择会<strong class=\"kw\" tabindex=\"0\" role=\"button\">以一种抵消的方式</strong>影响未来可发放的股利，使所有未来股利的总现值保持不变。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">区分“股利本身”与“股利政策”</strong>：尽管<strong class=\"kw\" tabindex=\"0\" role=\"button\">股利确实决定了股价</strong>（股利折现模型），但<strong class=\"kw\" tabindex=\"0\" role=\"button\">股利政策选择</strong>（如股利是否延期发放、当期发放数额多少）<strong class=\"kw\" tabindex=\"0\" role=\"button\">不能决定股票价值</strong>。股利无关论不是说股利本身不重要，而是说<strong class=\"kw\" tabindex=\"0\" role=\"button\">股利政策与公司价值无关</strong>。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">价值的根本源泉（收尾加分句）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>公司价值最终源于<strong class=\"kw\" tabindex=\"0\" role=\"button\">基础业务所产生的自由现金流</strong>（它决定了对投资者的总分配水平）；在完美市场中，利润分配通过<strong class=\"kw\" tabindex=\"0\" role=\"button\">派发股利</strong>还是<strong class=\"kw\" tabindex=\"0\" role=\"button\">回购股票</strong>完成并不重要，现实中是<strong class=\"kw\" tabindex=\"0\" role=\"button\">资本市场摩擦</strong>塑造了公司的股利政策。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-5-1",
      "code": "5-1",
      "chapter": "第五章《信息不对称与融资选择》",
      "chapterShort": "第五章",
      "title": "融资排序假说（优序融资理论）",
      "ref": "第 5 章第四节",
      "examType": "简答（高概率）+ 论述题 1 主线第 4 环",
      "category": "short",
      "highProb": true,
      "alsoEssay": true,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">成因（信息不对称 → “柠檬”问题与逆向选择）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>管理者掌握公司真实价值：真实价值高于市价时不愿发行股票，真实价值低于市价时才倾向发行，从而产生<strong class=\"kw\" tabindex=\"0\" role=\"button\">“柠檬”问题与逆向选择</strong>；</li><li>因此，一旦公司宣告发行股票，就会向市场传递<strong class=\"kw\" tabindex=\"0\" role=\"button\">股价可能被高估</strong>的坏信号，投资者只在原先愿付价格上打折（支付低于真实价值的折扣价格），导致<strong class=\"kw\" tabindex=\"0\" role=\"button\">股价下跌、股权融资成本上升</strong>；</li><li>相比之下，债务融资的信息不对称程度较低，内部留存收益无信息不对称。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">核心融资顺序（结论）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>① <strong class=\"kw\" tabindex=\"0\" role=\"button\">首选留存收益</strong>（内部融资，无信息不对称与逆向选择成本）；</li><li>② <strong class=\"kw\" tabindex=\"0\" role=\"button\">其次债务融资</strong>（外部融资中信息不对称程度较低）；</li><li>③ <strong class=\"kw\" tabindex=\"0\" role=\"button\">最后股权融资（发行新股）</strong>（信息不对称最严重、易被低估，仅作为最后选择）。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-7-1",
      "code": "7-1",
      "chapter": "第七章《融资的代理成本》",
      "chapterShort": "第七章",
      "title": "债务的代理成本与代理收益",
      "ref": "教材 P147–P151",
      "examType": "简答 / 论述题 1 主线第 5 环",
      "category": "short",
      "highProb": false,
      "alsoEssay": true,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">两类基础代理问题（P148 了解衔接）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>第一类：股东与管理者之间的利益冲突（盈余管理、在职消费、偷懒）；</li><li>第二类：股权集中下大股东与中小股东之间的利益冲突（控制权大于现金流权引发利益输送与掏空/隧道效应）。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务的代理成本（股东与债权人利益冲突，P150–P151）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">何时最显著</strong>：公司<strong class=\"kw\" tabindex=\"0\" role=\"button\">越接近或越濒临资不抵债（破产）</strong>，债务代理成本越显著（破产时资产归债权人，股东几乎无损失，冒险动机最强）。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">三大表现</strong>：</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">过度投资</strong>：财务困境时，股东有动机拿债权人的钱冒险，接受<strong class=\"kw\" tabindex=\"0\" role=\"button\">净现值为负（<span class=\"math-inline\">NPV&lt;0</span>）</strong>的高风险项目；</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">投资不足</strong>：财务困境时，因新项目大部分收益流向债权人，股东拒绝<strong class=\"kw\" tabindex=\"0\" role=\"button\">净现值为正（<span class=\"math-inline\">NPV&gt;0</span>）</strong>的项目；</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">资产替代效应</strong>：股东倾向于用<strong class=\"kw\" tabindex=\"0\" role=\"button\">高风险资产替代低风险资产</strong>，损害债权人利益（且最终由股东在事前通过更高的借债成本承担）。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务的代理收益——詹森（Jensen）自由现金流假说（P151）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>借债使公司必须定期偿还本金和利息，<strong class=\"kw\" tabindex=\"0\" role=\"button\">减少了可自由支配的剩余现金流</strong>，从而<strong class=\"kw\" tabindex=\"0\" role=\"button\">约束了管理者的浪费性开支</strong>，带来约束性的好处，即<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务的代理收益</strong>。</li></ul>"
        }
      ]
    },
    {
      "id": "essay-1",
      "code": "论述 1",
      "chapter": "已锁定论述题",
      "chapterShort": "论述专项",
      "title": "现代资本结构理论的循序渐进演进",
      "ref": "≥450 字考试直接写版",
      "examType": "已锁定论述题（必背）",
      "category": "essay",
      "highProb": true,
      "alsoEssay": true,
      "prompt": "论述现代资本结构理论（以 MM 定理为起点）是如何通过逐步放宽假设演进发展的。（不少于 400 字）",
      "diagram": null,
      "introHtml": "<p class=\"point-para\">现代资本结构理论遵循<strong class=\"kw\" tabindex=\"0\" role=\"button\">“从完美无摩擦基准出发、循序渐进放宽假设、逐步引入市场摩擦”</strong>的演进逻辑，共经历五个核心阶段：</p>",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">起点：完美无摩擦资本市场下的 MM 定理（资本结构无关）</strong>。在完全理性且预期一致、无信息不对称、无交易成本及无税收破产成本的完美市场中，<strong class=\"kw\" tabindex=\"0\" role=\"button\">MM 第一定理</strong>指出，公司价值仅由资产产生的现金流决定，与资本结构无关（<span class=\"math-inline\">V<sub>L</sub> = V<sub>U</sub> = E + D</span>）；<strong class=\"kw\" tabindex=\"0\" role=\"button\">MM 第二定理</strong>指出，随着债务比例上升，股权风险加大，杠杆股权资本成本线性上升（<span class=\"math-inline\">r<sub>E</sub> = r<sub>U</sub> + <span class = \"m-frac\"><span class = \"m-num\">D</span><span class = \"m-den\">E</span></span>(r<sub>U</sub> - r<sub>D</sub>)</span>），低成本债务的好处被高股权成本完全抵消，加权平均资本成本（WACC）保持不变。",
          "bodyHtml": ""
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">放宽假设一：引入公司所得税（有税 MM 定理）</strong>。由于债务利息可在税前扣除，负债产生<strong class=\"kw\" tabindex=\"0\" role=\"button\">利息抵税收益（利息税盾）</strong>，此时有杠杆公司价值高于无杠杆公司：<span class=\"math-inline\">V<sub>L</sub> = V<sub>U</sub> + PV(<span class = \"m-text\">利息抵税收益</span>)</span>，且税后 WACC 随杠杆上升而下降（在 <span class=\"math-inline\">D/E</span> 恒定前提下，<span class=\"math-inline\">r<sub><span class = \"m-text\">WACC</span></sub> = r<sub>U</sub> - dτ r<sub>D</sub></span>）。但该模型隐含“债务越多价值越大”，无法解释现实中公司为何不全部负债，也不存在最优资本结构。",
          "bodyHtml": ""
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">放宽假设二：引入财务困境与破产成本（静态权衡理论）</strong>。现实中过高债务会引发财务困境成本与破产成本（最终由股东事前承担）。公司需在债务的<strong class=\"kw\" tabindex=\"0\" role=\"button\">利息抵税收益</strong>与<strong class=\"kw\" tabindex=\"0\" role=\"button\">财务困境/破产成本</strong>之间权衡，当边际税盾收益等于边际破产成本时，存在<strong class=\"kw\" tabindex=\"0\" role=\"button\">最优资本结构</strong>。",
          "bodyHtml": ""
        },
        {
          "index": 4,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">放宽假设三：引入信息不对称（融资排序假说）</strong>。由于管理者比外部投资者更了解公司真实价值，发行新股会引发“柠檬”问题与<strong class=\"kw\" tabindex=\"0\" role=\"button\">逆向选择</strong>，向市场传递股价被高估的坏信号，导致股价下跌、股权融资成本高昂。因此，公司融资呈现明显的<strong class=\"kw\" tabindex=\"0\" role=\"button\">优序选择</strong>：首选无信息不对称的<strong class=\"kw\" tabindex=\"0\" role=\"button\">留存收益</strong>，其次信息不对称程度较低的<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务融资</strong>，最后才选择<strong class=\"kw\" tabindex=\"0\" role=\"button\">股权融资</strong>。",
          "bodyHtml": ""
        },
        {
          "index": 5,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">放宽假设四：引入代理冲突（拓展的权衡理论）</strong>。公司越濒临资不抵债，股东与债权人的利益冲突越剧烈，会产生<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务代理成本</strong>（包括接受 <span class=\"math-inline\">NPV&lt;0</span> 高风险项目的<strong class=\"kw\" tabindex=\"0\" role=\"button\">过度投资</strong>、拒绝 <span class=\"math-inline\">NPV&gt;0</span> 项目的<strong class=\"kw\" tabindex=\"0\" role=\"button\">投资不足</strong>以及<strong class=\"kw\" tabindex=\"0\" role=\"button\">资产替代效应</strong>）；另一方面，依据<strong class=\"kw\" tabindex=\"0\" role=\"button\">詹森自由现金流假说</strong>，债务还本付息减少了可自由支配的剩余现金流，抑制了浪费性开支，带来<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务代理收益</strong>。综合上述摩擦，权衡理论进一步拓展为：",
          "bodyHtml": "<div class=\"math-block\">V<sub>L</sub> = V<sub>U</sub> + PV(<span class = \"m-text\">利息抵税收益</span>) - PV(<span class = \"m-text\">财务困境成本</span>) - PV(<span class = \"m-text\">债务代理成本</span>) + PV(<span class = \"m-text\">债务代理收益</span>)</div><p class=\"point-para\">正是税收、破产成本、信息不对称与代理冲突等市场摩擦，共同塑造了现实中企业的最优资本结构。</p>"
        }
      ]
    },
    {
      "id": "fin-8-1",
      "code": "8-1",
      "chapter": "第八章《资本结构与资本预算》",
      "chapterShort": "第八章",
      "title": "应用 WACC 法的三点假设",
      "ref": "教材 P183",
      "examType": "简答 / 计算题原理小问（极简版）",
      "category": "short",
      "highProb": false,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">项目承担平均风险</strong>：投资项目的市场风险相当于公司投资的平均市场风险。",
          "bodyHtml": ""
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">债务股权比率（<span class=\"math-inline\">D/E</span>）保持不变</strong>：公司持续调整杠杆，使按<strong class=\"kw\" tabindex=\"0\" role=\"button\">市值</strong>计算的 <span class=\"math-inline\">D/E</span> 比率保持不变（故 WACC 不随杠杆变动）。",
          "bodyHtml": ""
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">公司所得税是唯一考虑的市场摩擦</strong>：杠杆对估值的影响主要通过利息抵税起作用，暂不考虑个人所得税、证券发行成本、财务困境成本和代理成本。",
          "bodyHtml": ""
        }
      ]
    },
    {
      "id": "fin-9-1",
      "code": "9-1",
      "chapter": "第九章《资本预算中的实物期权》",
      "chapterShort": "第九章",
      "title": "实物期权与金融期权的概念、区别及常见种类",
      "ref": "第 9 章第一节",
      "examType": "简答（高概率，本章不考计算）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">概念</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">实物期权（real options）</strong>：在<strong class=\"kw\" tabindex=\"0\" role=\"button\">获知新信息后做出特定经营决策的权利</strong>（允许决策者在不确定环境下保留经营灵活性，增加投资机会价值）。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">金融期权</strong>：赋予持有者在未来某个时期以<strong class=\"kw\" tabindex=\"0\" role=\"button\">固定价格（执行价格）买进或卖出特定金融资产的权利（而非义务）</strong>。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">关键区别（教材原话必背！）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">核心区别</strong>：<strong class=\"kw\" tabindex=\"0\" role=\"button\">实物期权及其标的资产通常不在竞争市场中交易</strong>（而金融期权及其标的金融资产通常在公开竞争市场中标准化交易）。</li><li><em>补充</em>：实物期权标的为实体投资项目/经营选择权，决策者可通过经营管理影响标的价值；但尽管存在上述差异，金融期权的许多定价原理同样适用于实物期权。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">实物期权的常见种类</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>① <strong class=\"kw\" tabindex=\"0\" role=\"button\">延迟期权（等待期权）</strong>；</li><li>② <strong class=\"kw\" tabindex=\"0\" role=\"button\">增长期权（扩张期权）</strong>；</li><li>③ <strong class=\"kw\" tabindex=\"0\" role=\"button\">放弃期权（关停/收缩期权）</strong>（以及分阶段投资、改变投资方向等）。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-12-1",
      "code": "12-1",
      "chapter": "第十二章《金融期权定价》",
      "chapterShort": "第十二章",
      "title": "卖权—买权平价关系（Put-Call Parity）",
      "ref": "教材 P321，图 12-6",
      "examType": "简答 / 画图说明（A/B 卷之一可能考；**考场必带尺子，三件套缺一不可**）",
      "category": "short",
      "highProb": false,
      "alsoEssay": false,
      "prompt": "",
      "diagram": "put-call-parity",
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">① 必须画图（图 12-6，两张并排折线图，横轴股价 <span class=\"math-inline\">S</span>、纵轴收益）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">左图（股票 + 看跌期权）</strong>：虚线画 <span class=\"math-inline\">45<sup>°</sup></span> 股票线；实线为组合收益——<span class=\"math-inline\">S  ≤  K</span> 时水平停在 <span class=\"math-inline\">K</span>，<span class=\"math-inline\">S &gt; K</span> 时沿 <span class=\"math-inline\">45<sup>°</sup></span> 斜线上升。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">右图（无风险债券 + 看涨期权）</strong>：虚线画水平线 <span class=\"math-inline\">K</span>（无风险债券）；实线为组合收益——<span class=\"math-inline\">S  ≤  K</span> 时水平停在 <span class=\"math-inline\">K</span>，<span class=\"math-inline\">S &gt; K</span> 时沿 <span class=\"math-inline\">45<sup>°</sup></span> 斜线上升。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">② 必须写表达式（式 12.1 / 12.2）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li>标的股票无股利：<span class=\"math-inline\">S + P = PV(K) + C</span>，整理得 <span class=\"math-inline\">C = P + S - PV(K)</span></li><li>（若期权期内派发股利：<span class=\"math-inline\">S + P = PV(K) + PV(<span class = \"m-text\">Div</span>) + C</span>，式 12.3）</li><li>符号说明：<span class=\"math-inline\">S</span> 为当前股价，<span class=\"math-inline\">K</span> 为执行价格，<span class=\"math-inline\">PV(K)</span> 为面值 <span class=\"math-inline\">K</span> 的零息无风险债券现值，<span class=\"math-inline\">C</span> 为欧式看涨期权价格，<span class=\"math-inline\">P</span> 为同期限同执行价的欧式看跌期权价格。</li></ul>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">③ 必须写文字说明（推导逻辑）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">组合一（股票 + 看跌期权）</strong>：到期日若 <span class=\"math-inline\">S<sub>T</sub>  ≤  K</span>，执行看跌期权以 <span class=\"math-inline\">K</span> 卖出股票，得收益 <span class=\"math-inline\">K</span>；若 <span class=\"math-inline\">S<sub>T</sub> &gt; K</span>，不执行期权、继续持有股票，得收益 <span class=\"math-inline\">S<sub>T</sub></span>。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">组合二（面值 <span class=\"math-inline\">K</span> 无风险债券 + 看涨期权）</strong>：到期日若 <span class=\"math-inline\">S<sub>T</sub>  ≤  K</span>，不执行看涨期权，得债券收益 <span class=\"math-inline\">K</span>；若 <span class=\"math-inline\">S<sub>T</sub> &gt; K</span>，用债券收益 <span class=\"math-inline\">K</span> 执行看涨期权买入股票，得收益 <span class=\"math-inline\">S<sub>T</sub></span>。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">结论</strong>：两种组合在到期日的所有状态下<strong class=\"kw\" tabindex=\"0\" role=\"button\">收益完全相同</strong>，根据<strong class=\"kw\" tabindex=\"0\" role=\"button\">无套利原理（一价定律）</strong>，两组合当前成本（价格）必定相等，即 <span class=\"math-inline\">S + P = PV(K) + C</span>。</li></ul>"
        },
        {
          "index": 4,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">④ 套利思路与例 12-1 / 12-2 关键提醒（含拐点核验）</strong>",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">画图防错</strong>：拐点坐标均为 <span class=\"math-inline\">(K, K)</span>，横轴为到期股价 <span class=\"math-inline\">S<sub>T</sub></span>、纵轴为<strong class=\"kw\" tabindex=\"0\" role=\"button\">到期价值</strong>（不是扣成本后的利润图）；纯理论题直接标 <span class=\"math-inline\">K</span>，不写具体数字。</li><li>比较 <span class=\"math-inline\">S<sub>0</sub>+P<sub>0</sub></span> 与 <span class=\"math-inline\">PV(K)+C<sub>0</sub></span>；买入相对低估、卖出相对高估；按状态验证未来净现金流为0。</li><li>例12-1：S=20、C=3、P=1、K=20、r=5%、T=1。A=21，B=22.047619…；买股票−20、买Put−1、借款+19.047619…、卖Call+3；期初净流入1.047619…，到期两组合抵消。</li><li>例12-2：S=19、P=3.2、K=20、r=4%、T=1。复制Call成本 <span class=\"math-inline\">19+3.2-20/1.04 = 2.969230769…</span>。经纪商是<strong class=\"kw\" tabindex=\"0\" role=\"button\">卖方</strong>，报价严格大于该值才可锁定正利润；若是买方，报价低于复制成本且卖空复制组合才是套利。两种情况都是买便宜卖贵。不可先把成本舍入3元再界定严格不等式。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-12-2",
      "code": "12-2",
      "chapter": "第十二章《金融期权定价》",
      "chapterShort": "第十二章",
      "title": "期权基础概念与四种头寸到期收益图",
      "ref": "12.pptx · 第 12 章核心前置",
      "examType": "基础必背（配 4 合 1 收益图）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">15分必考：两期二叉树复制定价</strong>，看跌期权为老师强调的可能方向，并非确定考题。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">平价关系</strong>：图12-6的两图、公式、文字说明。</li><li>必要前置：买权/卖权、四种头寸收益与利润、单期复制。</li><li>一价定律 → 逐状态收益相同 → 平价关系 → 股票与债券复制 → 单期二叉树 → 两期逆推。</li><li>风险中性概率、B-S及非核心扩展不安排正式教学；股利平价只作补充。</li></ul>",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">期权核心概念与买权/卖权区分</strong>",
          "bodyHtml": "<p class=\"point-para\">期权赋予持有者在规定期限以约定价格买入或卖出标的资产的权利，而非义务。买方支付权利金并拥有选择权，卖方收取权利金并承担买方行权时的履约义务。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>概念</th><th>含义</th></tr></thead><tbody><tr><td>看涨期权（Call，买权）</td><td>固定价格买入资产的权利，市场价越高越有利</td></tr><tr><td>看跌期权（Put，卖权）</td><td>固定价格卖出资产的权利，市场价越低越有利</td></tr><tr><td>执行价格 <span class=\"math-inline\">K</span></td><td>行权时使用的约定价格</td></tr><tr><td><span class=\"math-inline\">S<sub>T</sub></span></td><td>到期市场股价</td></tr><tr><td><span class=\"math-inline\">C<sub>0</sub>,P<sub>0</sub></span></td><td>当前看涨、看跌期权价格（权利金）</td></tr><tr><td>欧式/美式</td><td>欧式仅到期日行权；美式可以在到期日或之前行权</td></tr></tbody></table></div><p class=\"point-para\">买权、卖权描述的是期权种类，不是买入、卖出期权的头寸方向。</p>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">四种头寸的到期收益（Payoff）与净利润公式</strong>",
          "bodyHtml": "<p class=\"point-para\">以下净利润暂不考虑权利金的时间价值；若题目要求到期时点净利润，则权利金需按适用利率终值化。</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>头寸</th><th>到期收益</th><th>净利润</th></tr></thead><tbody><tr><td>买入看涨</td><td><span class=\"math-inline\"><span class = \"m-fn\">max</span>(S<sub>T</sub>-K,0)</span></td><td><span class=\"math-inline\"><span class = \"m-fn\">max</span>(S<sub>T</sub>-K,0)-C<sub>0</sub></span></td></tr><tr><td>卖出看涨</td><td><span class=\"math-inline\">-<span class = \"m-fn\">max</span>(S<sub>T</sub>-K,0)</span></td><td><span class=\"math-inline\">-<span class = \"m-fn\">max</span>(S<sub>T</sub>-K,0)+C<sub>0</sub></span></td></tr><tr><td>买入看跌</td><td><span class=\"math-inline\"><span class = \"m-fn\">max</span>(K-S<sub>T</sub>,0)</span></td><td><span class=\"math-inline\"><span class = \"m-fn\">max</span>(K-S<sub>T</sub>,0)-P<sub>0</sub></span></td></tr><tr><td>卖出看跌</td><td><span class=\"math-inline\">-<span class = \"m-fn\">max</span>(K-S<sub>T</sub>,0)</span></td><td><span class=\"math-inline\">-<span class = \"m-fn\">max</span>(K-S<sub>T</sub>,0)+P<sub>0</sub></span></td></tr></tbody></table></div>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">四种期权到期收益图与盈亏平衡点</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 四种期权到期收益图</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MjAiIGhlaWdodD0iNDEwIiB2aWV3Qm94PSIwIDAgNjIwIDQxMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0id2hpdGUiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48dGV4dCB4PSIxNTUiIHk9IjIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPkxvbmcgQ2FsbDwvdGV4dD48cGF0aCBkPSJNMzAgMzUgVjE3NyBNMzAgMTA0IEgyODUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzU5NjU3OSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz48cGF0aCBkPSJNMTU1IDM4IFYxNzciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2EyYTliNCIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtZGFzaGFycmF5PSI1IDQiLz48dGV4dCB4PSIxNTUiIHk9IjE5MSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5LPC90ZXh0Pjx0ZXh0IHg9IjI4MCIgeT0iMTE5IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNfVDwvdGV4dD48dGV4dCB4PSIyMiIgeT0iMTA4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJlbmQiIGZpbGw9IiMyNjM2NGIiPjA8L3RleHQ+PHRleHQgeD0iMzMiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJzdGFydCIgZmlsbD0iIzI2MzY0YiI+UGF5b2ZmPC90ZXh0PjxwYXRoIGQ9Ik0zMCAxMDQgTDE1NSAxMDQgTDI4MCA0NCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTQ3ZDc4IiBzdHJva2Utd2lkdGg9IjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzEwLDApIj48dGV4dCB4PSIxNTUiIHk9IjIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNob3J0IENhbGw8L3RleHQ+PHBhdGggZD0iTTMwIDM1IFYxNzcgTTMwIDEwNCBIMjg1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS4yIi8+PHBhdGggZD0iTTE1NSAzOCBWMTc3IiBmaWxsPSJub25lIiBzdHJva2U9IiNhMmE5YjQiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0Ii8+PHRleHQgeD0iMTU1IiB5PSIxOTEiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+SzwvdGV4dD48dGV4dCB4PSIyODAiIHk9IjExOSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5TX1Q8L3RleHQ+PHRleHQgeD0iMjIiIHk9IjEwOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0iZW5kIiBmaWxsPSIjMjYzNjRiIj4wPC90ZXh0Pjx0ZXh0IHg9IjMzIiB5PSIzMiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIGZpbGw9IiMyNjM2NGIiPlBheW9mZjwvdGV4dD48cGF0aCBkPSJNMzAgMTA0IEwxNTUgMTA0IEwyODAgMTY0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxNDdkNzgiIHN0cm9rZS13aWR0aD0iMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDIwNSkiPjx0ZXh0IHg9IjE1NSIgeT0iMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+TG9uZyBQdXQ8L3RleHQ+PHBhdGggZD0iTTMwIDM1IFYxNzcgTTMwIDEwNCBIMjg1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS4yIi8+PHBhdGggZD0iTTE1NSAzOCBWMTc3IiBmaWxsPSJub25lIiBzdHJva2U9IiNhMmE5YjQiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0Ii8+PHRleHQgeD0iMTU1IiB5PSIxOTEiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+SzwvdGV4dD48dGV4dCB4PSIyODAiIHk9IjExOSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5TX1Q8L3RleHQ+PHRleHQgeD0iMjIiIHk9IjEwOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0iZW5kIiBmaWxsPSIjMjYzNjRiIj4wPC90ZXh0Pjx0ZXh0IHg9IjMzIiB5PSIzMiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIGZpbGw9IiMyNjM2NGIiPlBheW9mZjwvdGV4dD48cGF0aCBkPSJNMzAgNDQgTDE1NSAxMDQgTDI4MCAxMDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzE0N2Q3OCIgc3Ryb2tlLXdpZHRoPSIzIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMxMCwyMDUpIj48dGV4dCB4PSIxNTUiIHk9IjIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNob3J0IFB1dDwvdGV4dD48cGF0aCBkPSJNMzAgMzUgVjE3NyBNMzAgMTA0IEgyODUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzU5NjU3OSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz48cGF0aCBkPSJNMTU1IDM4IFYxNzciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2EyYTliNCIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtZGFzaGFycmF5PSI1IDQiLz48dGV4dCB4PSIxNTUiIHk9IjE5MSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5LPC90ZXh0Pjx0ZXh0IHg9IjI4MCIgeT0iMTE5IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNfVDwvdGV4dD48dGV4dCB4PSIyMiIgeT0iMTA4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJlbmQiIGZpbGw9IiMyNjM2NGIiPjA8L3RleHQ+PHRleHQgeD0iMzMiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJzdGFydCIgZmlsbD0iIzI2MzY0YiI+UGF5b2ZmPC90ZXh0PjxwYXRoIGQ9Ik0zMCAxNjQgTDE1NSAxMDQgTDI4MCAxMDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzE0N2Q3OCIgc3Ryb2tlLXdpZHRoPSIzIi8+PC9nPjwvc3ZnPg==\" alt=\"四种期权到期收益图\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <ul class=\"point-sublist\"><li>买入Call左平右升；买入Put左降右平。卖方与买方收益关于横轴对称。</li><li>利润图：买方整条收益曲线下移权利金，卖方上移权利金。</li><li>行权分界点是 <span class=\"math-inline\">K</span>；盈亏平衡点（不计时间价值）Call为 <span class=\"math-inline\">K+C<sub>0</sub></span>、Put为 <span class=\"math-inline\">K-P<sub>0</sub></span>。</li><li>行权不等于盈利：Put执行价100、权利金8、到期价95时行权收益5，净利润−3；放弃则−8。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-12-3",
      "code": "12-3",
      "chapter": "第十二章《金融期权定价》",
      "chapterShort": "第十二章",
      "title": "单期二叉树复制定价与三大核心公式",
      "ref": "12.pptx · 三个节点通用公式",
      "examType": "计算前置必背公式（15分大题基础）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">单期二叉树识图与参数含义（<span class=\"math-inline\">S, V, Δ, B, r<sub>f</sub></span>）</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 单期二叉树复制定价示意图</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NDAiIGhlaWdodD0iMTY1IiB2aWV3Qm94PSIwIDAgNDQwIDE2NSI+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPgogICAgPHRleHQgeD0iODUiIHk9IjE4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM1OTY1NzkiPnTvvIjlvZPliY3oioLngrnvvIk8L3RleHQ+CiAgICA8dGV4dCB4PSIzNDAiIHk9IjE4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM1OTY1NzkiPnQrMe+8iOS4i+S4gOacn++8iTwvdGV4dD4KICAgIDxwYXRoIGQ9Ik0xNDIgOTAgTDI2OCA0OCBNMTQyIDkwIEwyNjggMTMwIiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS42Ii8+CiAgICA8dGV4dCB4PSI4NSIgeT0iODYiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNSIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+UyA9IDEwMDwvdGV4dD4KICAgIDx0ZXh0IHg9Ijg1IiB5PSIxMDUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+ViA9ID/vvIjmnJ/mnYPvvIk8L3RleHQ+CiAgICA8dGV4dCB4PSIzNDAiIHk9IjQ0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIGZvbnQtd2VpZ2h0PSI3MDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNfdSA9IDEzMDwvdGV4dD4KICAgIDx0ZXh0IHg9IjM0MCIgeT0iNjIiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vl91ID0gMDwvdGV4dD4KICAgIDx0ZXh0IHg9IjM0MCIgeT0iMTI2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIGZvbnQtd2VpZ2h0PSI3MDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlNfZCA9IDkwPC90ZXh0PgogICAgPHRleHQgeD0iMzQwIiB5PSIxNDQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vl9kID0gMjA8L3RleHQ+CiAgPC9zdmc+\" alt=\"单期二叉树复制定价示意图\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <p class=\"point-para\">S=Stock 股票价格；V=Value 期权价值；u=上涨，d=下跌。图中上下节点各有一个S和一个V。当前节点的S随小树位置改变。</p><ul class=\"point-sublist\"><li><span class=\"math-inline\">Δ</span>：复制股数，正为买入、负为卖空。</li><li><span class=\"math-inline\">B</span>：当前节点债券投资金额，正为买债、负为借款。</li><li><span class=\"math-inline\">r<sub>f</sub></span>：每期无风险利率。</li></ul>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">逐状态复制原理与三大核心公式（<span class=\"math-inline\">Δ, B, V</span>）及例题</strong>",
          "bodyHtml": "<p class=\"point-para\">逐状态复制：</p><div class=\"math-block\">S<sub>u</sub>Δ+B(1+r<sub>f</sub>) = V<sub>u</sub>,<span class = \"m-quad\"></span> S<sub>d</sub>Δ+B(1+r<sub>f</sub>) = V<sub>d</sub></div><p class=\"point-para\">相减求股数，再代回求债券金额；一价定律给出期权价格。</p><div class=\"math-block\"><span class = \"m-boxed\">Δ = <span class = \"m-frac\"><span class = \"m-num\">V<sub>u</sub>-V<sub>d</sub></span><span class = \"m-den\">S<sub>u</sub>-S<sub>d</sub></span></span></span></div><div class=\"math-block\"><span class = \"m-boxed\">B = <span class = \"m-frac\"><span class = \"m-num\">V<sub>d</sub>-S<sub>d</sub>Δ</span><span class = \"m-den\">1+r<sub>f</sub></span></span></span></div><div class=\"math-block\"><span class = \"m-boxed\">V = SΔ+B</span></div><p class=\"point-para\">记忆：期权价值差在上，股价差在下；B用右下节点；V用当前左侧节点，保留负号。上式要求下一期股价不同且无套利（无股利时 <span class=\"math-inline\">S<sub>d</sub>&lt;S(1+r<sub>f</sub>)&lt;S<sub>u</sub></span>），允许卖空、借贷；复制头寸在各节点可调整。</p><p class=\"point-para\">例：上图K=110看跌、r=5%，<span class=\"math-inline\">Δ = (0-20)/(130-90) = -0.500</span>，<span class=\"math-inline\">B = (20-90 × (-0.5))/1.05 = 61.904761…</span>，<span class=\"math-inline\">V = 100 × (-0.5)+B = 11.90</span>。</p>"
        }
      ]
    },
    {
      "id": "fin-12-4",
      "code": "12-4",
      "chapter": "第十二章《金融期权定价》",
      "chapterShort": "第十二章",
      "title": "两期二叉树四图规范、分步逆推与考场核验卡",
      "ref": "12.pptx P18–19 · 15分必考",
      "examType": "已锁定大题（15分必考 · 含四图）",
      "category": "short",
      "highProb": true,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "<p class=\"point-para\">示范采用课件第18—19页的股价数据，将原Call改为Put的同源变式：<span class=\"math-inline\">S<sub>0</sub> = 30</span>，<span class=\"math-inline\">K = 38</span>，每期<span class=\"math-inline\">r<sub>f</sub> = 3%</span>，两期欧式，不派股利。所有计算保留中间完整精度，图上或答卷最终按题意舍入。</p>",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">图1：整体股价树（到期节点同时写收益）</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 两期整体股价树</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MjAiIGhlaWdodD0iMjUwIiB2aWV3Qm94PSIwIDAgNjIwIDI1MCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSI2NSIgeT0iMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0wPC90ZXh0Pjx0ZXh0IHg9IjMwMCIgeT0iMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0xPC90ZXh0Pjx0ZXh0IHg9IjU1MCIgeT0iMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0yPC90ZXh0PjxwYXRoIGQ9Ik0xMDMgMTMwIEwyNjMgNzAgTTEwMyAxMzAgTDI2MyAxOTAgTTMzNyA3MCBMNTAzIDQwIE0zMzcgNzAgTDUwMyAxMzAgTTMzNyAxOTAgTDUwMyAxMzAgTTMzNyAxOTAgTDUwMyAyMjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzU5NjU3OSIgc3Ryb2tlLXdpZHRoPSIxLjQiLz48dGV4dCB4PSI2NSIgeT0iMTI2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzA8L3RleHQ+PHRleHQgeD0iMzAwIiB5PSI2NiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5TPTM2PC90ZXh0Pjx0ZXh0IHg9IjMwMCIgeT0iMTg2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MjY8L3RleHQ+PHRleHQgeD0iNTUwIiB5PSIzNiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMjYzNjRiIj5TPTQyPC90ZXh0Pjx0ZXh0IHg9IjU1MCIgeT0iNTMiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vj0wPC90ZXh0Pjx0ZXh0IHg9IjU1MCIgeT0iMTI2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzI8L3RleHQ+PHRleHQgeD0iNTUwIiB5PSIxNDMiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vj02PC90ZXh0Pjx0ZXh0IHg9IjU1MCIgeT0iMjE2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MjI8L3RleHQ+PHRleHQgeD0iNTUwIiB5PSIyMzMiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vj0xNjwvdGV4dD48L3N2Zz4=\" alt=\"两期整体股价树\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <p class=\"point-para\">到期Put使用 <span class=\"math-inline\"><span class = \"m-fn\">max</span>(K-S<sub>T</sub>,0)</span>；Call使用 <span class=\"math-inline\"><span class = \"m-fn\">max</span>(S<sub>T</sub>-K,0)</span>。仅在终端直接计算行权收益（欧式）。</p>"
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">图2：右上单期树（t=1→2）</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 右上单期树</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MjAiIGhlaWdodD0iMTU1IiB2aWV3Qm94PSIwIDAgNDIwIDE1NSI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSI3MCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0xPC90ZXh0Pjx0ZXh0IHg9IjMzMCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0yPC90ZXh0PjxwYXRoIGQ9Ik0xMjUgODUgTDI2MCA0NSBNMTI1IDg1IEwyNjAgMTI1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHRleHQgeD0iNzUiIHk9IjgxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzY8L3RleHQ+PHRleHQgeD0iNzUiIHk9Ijk4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMxNDdkNzgiPlY9PzwvdGV4dD48dGV4dCB4PSIzMzAiIHk9IjQxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9NDI8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSI1OCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMTQ3ZDc4Ij5WPTA8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSIxMjEiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+Uz0zMjwvdGV4dD48dGV4dCB4PSIzMzAiIHk9IjEzOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMTQ3ZDc4Ij5WPTY8L3RleHQ+PC9zdmc+\" alt=\"右上单期树\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <div class=\"math-block\">Δ = <span class = \"m-frac\"><span class = \"m-num\">0-6</span><span class = \"m-den\">42-32</span></span> = -0.600</div><div class=\"math-block\">B = <span class = \"m-frac\"><span class = \"m-num\">6-32(-0.6)</span><span class = \"m-den\">1.03</span></span> = 24.466019…</div><div class=\"math-block\">V<sub>u</sub><sup>(1)</sup> = 36(-0.6)+B = 2.866019… ≈ 2.87</div>"
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">图3：右下单期树（t=1→2）</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 右下单期树</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MjAiIGhlaWdodD0iMTU1IiB2aWV3Qm94PSIwIDAgNDIwIDE1NSI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSI3MCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0xPC90ZXh0Pjx0ZXh0IHg9IjMzMCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0yPC90ZXh0PjxwYXRoIGQ9Ik0xMjUgODUgTDI2MCA0NSBNMTI1IDg1IEwyNjAgMTI1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHRleHQgeD0iNzUiIHk9IjgxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MjY8L3RleHQ+PHRleHQgeD0iNzUiIHk9Ijk4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMxNDdkNzgiPlY9PzwvdGV4dD48dGV4dCB4PSIzMzAiIHk9IjQxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzI8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSI1OCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMTQ3ZDc4Ij5WPTY8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSIxMjEiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+Uz0yMjwvdGV4dD48dGV4dCB4PSIzMzAiIHk9IjEzOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMTQ3ZDc4Ij5WPTE2PC90ZXh0Pjwvc3ZnPg==\" alt=\"右下单期树\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <div class=\"math-block\">Δ = <span class = \"m-frac\"><span class = \"m-num\">6-16</span><span class = \"m-den\">32-22</span></span> = -1.000</div><div class=\"math-block\">B = <span class = \"m-frac\"><span class = \"m-num\">16-22(-1)</span><span class = \"m-den\">1.03</span></span> = 36.893204…</div><div class=\"math-block\">V<sub>d</sub><sup>(1)</sup> = 26(-1)+B = 10.893204… ≈ 10.89</div>"
        },
        {
          "index": 4,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">图4：最左单期树（t=0→1）</strong>",
          "bodyHtml": "\n    <figure class=\"svg-figure\">\n      <figcaption class=\"svg-figure-cap\">📐 左侧单期树</figcaption>\n      <div class=\"svg-figure-frame\">\n        <img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MjAiIGhlaWdodD0iMTU1IiB2aWV3Qm94PSIwIDAgNDIwIDE1NSI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSI3MCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0wPC90ZXh0Pjx0ZXh0IHg9IjMzMCIgeT0iMTciIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzI2MzY0YiI+dD0xPC90ZXh0PjxwYXRoIGQ9Ik0xMjUgODUgTDI2MCA0NSBNMTI1IDg1IEwyNjAgMTI1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1OTY1NzkiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHRleHQgeD0iNzUiIHk9IjgxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzA8L3RleHQ+PHRleHQgeD0iNzUiIHk9Ijk4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMxNDdkNzgiPlY9PzwvdGV4dD48dGV4dCB4PSIzMzAiIHk9IjQxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MzY8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSI1OCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMTQ3ZDc4Ij5WPTIuODY2MDE54oCmPC90ZXh0Pjx0ZXh0IHg9IjMzMCIgeT0iMTIxIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiMyNjM2NGIiPlM9MjY8L3RleHQ+PHRleHQgeD0iMzMwIiB5PSIxMzgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzE0N2Q3OCI+Vj0xMC44OTMyMDTigKY8L3RleHQ+PC9zdmc+\" alt=\"左侧单期树\" loading=\"lazy\" />\n      </div>\n    </figure>\n  <div class=\"math-block\">Δ<sub>0</sub> = <span class = \"m-frac\"><span class = \"m-num\">2.866019…-10.893204…</span><span class = \"m-den\">36-26</span></span> = -0.802718… ≈ -0.803</div><div class=\"math-block\">B<sub>0</sub> = <span class = \"m-frac\"><span class = \"m-num\">V<sub>d</sub>-S<sub>d</sub>Δ<sub>0</sub></span><span class = \"m-den\">1.03</span></span> = 30.8387… ≈ 30.84</div><div class=\"math-block\">V<sub>0</sub> = 30Δ<sub>0</sub>+B<sub>0</sub> ≈ <span class = \"m-boxed\">6.76</span></div><p class=\"point-para\">右侧两棵小树先算各自的V，作为最左侧小树的下一期期权价值。中间节点V是继续持有价值，<strong class=\"kw\" tabindex=\"0\" role=\"button\">不能以K减中间股价代替</strong>。美式期权才需要在允许行权的各节点比较继续持有与立即行权价值。</p>"
        },
        {
          "index": 5,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">4.1 考场核验卡</strong>",
          "bodyHtml": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>项目</th><th>看涨Call</th><th>看跌Put</th></tr></thead><tbody><tr><td>到期收益</td><td>max(S−K,0)</td><td>max(K−S,0)</td></tr><tr><td>复制股数</td><td>通常 <span class=\"math-inline\">Δ ≥ 0</span></td><td>通常 <span class=\"math-inline\">Δ ≤ 0</span></td></tr><tr><td>债券金额</td><td>通常 <span class=\"math-inline\">B ≤ 0</span></td><td>通常 <span class=\"math-inline\">B ≥ 0</span></td></tr><tr><td>两个下一期V均为0</td><td><span class=\"math-inline\">Δ = B = V = 0</span></td><td>同左</td></tr></tbody></table></div><p class=\"point-para\">符号判断适用于本章标准无股利欧式股票期权模型；严格正负需结合节点，不能把零收益节点判断为错。三个小树各用自己的S、Su、Sd、Vu、Vd。每小树验算：<span class=\"math-inline\">S<sub>u</sub>Δ+(1+r<sub>f</sub>)B = V<sub>u</sub></span>，下跌状态同理。</p><ul class=\"point-sublist\"><li>先圈Call/Put、K、每期利率，再写终端收益。</li><li>四图均标清时点：总树0/1/2，两棵右树1→2，左树0→1。</li><li>保留计算器完整中间精度；题干若明确要求使用逐步舍入后的数继续计算，则严格采用该规则。</li><li>教材勘误：P330图12-10(2)的max(32−38,0)=0（非4）；P331二维码12-3的−0.7×42改−0.7×43.2。</li></ul>"
        }
      ]
    },
    {
      "id": "fin-13-1",
      "code": "13-1",
      "chapter": "第十三章《衍生金融工具与风险管理》",
      "chapterShort": "第十三章",
      "title": "远期合约、期货合约与利率互换的概念",
      "ref": "教材 P374–P375 等",
      "examType": "简答 / 概念小问",
      "category": "short",
      "highProb": false,
      "alsoEssay": false,
      "prompt": "",
      "diagram": null,
      "introHtml": "",
      "points": [
        {
          "index": 1,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">远期合约</strong>：交易双方约定在未来某一特定时间，按今天锁定的价格交割特定数量资产的<strong class=\"kw\" tabindex=\"0\" role=\"button\">非标准化</strong>协议（柜台交易，存在违约风险）。",
          "bodyHtml": ""
        },
        {
          "index": 2,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">期货合约</strong>：<strong class=\"kw\" tabindex=\"0\" role=\"button\">标准化的远期合约</strong>，在有组织的交易所内通过公开竞价达成；流动性强，通过<strong class=\"kw\" tabindex=\"0\" role=\"button\">保证金制度</strong>和<strong class=\"kw\" tabindex=\"0\" role=\"button\">逐日盯市制度（每日结算损益）</strong>消除信用风险。",
          "bodyHtml": ""
        },
        {
          "index": 3,
          "headHtml": "<strong class=\"kw\" tabindex=\"0\" role=\"button\">利率互换（Interest rate swap，P374–P375）</strong>：",
          "bodyHtml": "<ul class=\"point-sublist\"><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">定义</strong>：交易双方相互交换债务利息支付（一方按固定利率支付，另一方按浮动利率支付），从而将浮动利率债务转为固定利率债务，或反之。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">核心特征</strong>：<strong class=\"kw\" tabindex=\"0\" role=\"button\">不涉及本金支付</strong>（名义本金仅用于算息）；不产生初始现金流，初始净现值为零（零成本证券）。</li><li><strong class=\"kw\" tabindex=\"0\" role=\"button\">作用</strong>：分离<strong class=\"kw\" tabindex=\"0\" role=\"button\">市场无风险利率变动风险</strong>与<strong class=\"kw\" tabindex=\"0\" role=\"button\">公司信用息差变动风险</strong>，使公司能自主选择承担哪种风险、消除哪种风险（或降低融资成本）。</li></ul>"
        }
      ]
    }
  ]
};
