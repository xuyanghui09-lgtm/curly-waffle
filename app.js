const ingredientCosts = {
  "去离子水": 0.2,
  "甘油": 7,
  "1,3-丙二醇": 18,
  "丁二醇": 18,
  "黄原胶": 48,
  "羟乙基纤维素": 68,
  "卡波姆": 86,
  "丙烯酸钠共聚物": 72,
  "辛酸/癸酸甘油三酯": 32,
  "角鲨烷": 86,
  "鲸蜡硬脂醇": 20,
  "甘油硬脂酸酯/PEG-100 硬脂酸酯": 38,
  "聚甘油-6 二硬脂酸酯": 95,
  "C13-15 烷": 58,
  "牛油果树果脂": 62,
  "泛醇": 96,
  "透明质酸钠": 2800,
  "甜菜碱": 28,
  "神经酰胺复合物": 680,
  "依克多因": 1300,
  "烟酰胺": 72,
  "3-O-乙基抗坏血酸": 780,
  "锌 PCA": 220,
  "辛酰水杨酸": 980,
  "乙酰基六肽-8": 1650,
  "腺苷": 920,
  "尿囊素": 55,
  "红没药醇": 510,
  "海藻糖": 46,
  "β-葡聚糖": 420,
  "肌肽": 880,
  "生育酚": 210,
  "椰油酰谷氨酸钠": 32,
  "椰油酰胺丙基甜菜碱": 15,
  "癸基葡糖苷": 28,
  "氯化钠": 1,
  "苯甲酸钠/山梨酸钾": 22,
  "PEG-40 氢化蓖麻油": 26,
  "EDTA 二钠": 18,
  "二氧化钛分散浆": 95,
  "甲氧基肉桂酸乙基己酯": 118,
  "双-乙基己氧苯酚甲氧苯基三嗪": 560,
  "聚羟基硬脂酸": 115,
  "苯氧乙醇/乙基己基甘油": 58,
  "柠檬酸/柠檬酸钠": 12,
  "甲基丙二醇": 22,
  "聚丙烯酸酯交联聚合物-6": 260,
  "丙烯酰二甲基牛磺酸铵/VP 共聚物": 210
};

const gradeProfiles = {
  "黄原胶": {
    grade: "Keltrol CG-SFT / Jungbunzlauer FNCS-PC",
    ion: "高",
    note: "非离子多糖，耐盐和耐 pH 波动较好，需关注拉丝感"
  },
  "羟乙基纤维素": {
    grade: "Natrosol 250 HHR CS / Cellosize HEC QP-100MH",
    ion: "高",
    note: "适合高电解质水相，透明度和溶胀时间需验证"
  },
  "卡波姆": {
    grade: "Carbopol Ultrez 21 / ETD 2020",
    ion: "中",
    note: "高盐、多价离子或强酸体系会明显降黏"
  },
  "丙烯酸钠共聚物": {
    grade: "Sepiplus 400 / Simulgel EG",
    ion: "中高",
    note: "预分散聚合物，工艺友好，需确认表活与油相兼容"
  },
  "聚丙烯酸酯交联聚合物-6": {
    grade: "Sepimax Zen",
    ion: "高",
    note: "适合含盐、酸类、烟酰胺等电解质压力较高的体系"
  },
  "丙烯酰二甲基牛磺酸铵/VP 共聚物": {
    grade: "Aristoflex AVC / Aristoflex Silk",
    ion: "中高",
    note: "冷配友好，遇高电解质仍建议做降黏曲线"
  }
};

function item(phase, name, inci, percent, functionText) {
  return { phase, name, inci, percent, functionText, ...(gradeProfiles[name] || {}) };
}

const productTypes = {
  serum: {
    label: "精华液",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 4, "基础保湿"),
      item("A", "1,3-丙二醇", "Propanediol", 4, "保湿/助溶"),
      item("A", "黄原胶", "Xanthan Gum", 0.18, "流变调节"),
      item("B", "羟乙基纤维素", "Hydroxyethylcellulose", 0.25, "透明增稠"),
      item("C", "苯氧乙醇/乙基己基甘油", "Phenoxyethanol, Ethylhexylglycerin", 0.8, "防腐"),
      item("C", "柠檬酸/柠檬酸钠", "Citric Acid, Sodium Citrate", 0.12, "pH 调节")
    ],
    process: "水相预混后低速分散胶体，45°C 以下加入热敏活性物与防腐体系。",
    ph: "5.2-5.8",
    viscosity: { low: "800-1800 cP", medium: "2500-4500 cP", high: "6000-9000 cP" },
    packageHint: "避光泵瓶或滴管瓶，优先选择低回吸结构"
  },
  cream: {
    label: "面霜",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 5, "基础保湿"),
      item("B", "辛酸/癸酸甘油三酯", "Caprylic/Capric Triglyceride", 7, "润肤"),
      item("B", "角鲨烷", "Squalane", 3, "柔润修护"),
      item("B", "鲸蜡硬脂醇", "Cetearyl Alcohol", 2.2, "结构剂"),
      item("B", "甘油硬脂酸酯/PEG-100 硬脂酸酯", "Glyceryl Stearate, PEG-100 Stearate", 2.8, "乳化"),
      item("C", "卡波姆", "Carbomer", 0.18, "增稠"),
      item("D", "苯氧乙醇/乙基己基甘油", "Phenoxyethanol, Ethylhexylglycerin", 0.8, "防腐")
    ],
    process: "水油相分别加热至 75°C，均质乳化后搅拌降温，45°C 以下加入活性物。",
    ph: "5.3-6.0",
    viscosity: { low: "12000-20000 cP", medium: "25000-45000 cP", high: "50000-85000 cP" },
    packageHint: "泵瓶更利于卫生，广口罐需提高防腐挑战强度"
  },
  lotion: {
    label: "乳液",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 4, "基础保湿"),
      item("B", "辛酸/癸酸甘油三酯", "Caprylic/Capric Triglyceride", 4.5, "润肤"),
      item("B", "聚甘油-6 二硬脂酸酯", "Polyglyceryl-6 Distearate", 2.2, "乳化"),
      item("B", "鲸蜡硬脂醇", "Cetearyl Alcohol", 1, "结构剂"),
      item("C", "丙烯酸钠共聚物", "Sodium Acrylates Copolymer", 0.7, "稳定增稠"),
      item("D", "苯氧乙醇/乙基己基甘油", "Phenoxyethanol, Ethylhexylglycerin", 0.8, "防腐")
    ],
    process: "水油相加热乳化，降温后加入聚合物稳定剂、活性物和防腐体系。",
    ph: "5.3-5.9",
    viscosity: { low: "3000-7000 cP", medium: "8000-15000 cP", high: "18000-30000 cP" },
    packageHint: "泵瓶或软管均可，需验证低温流动性"
  },
  toner: {
    label: "化妆水",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 3, "基础保湿"),
      item("A", "丁二醇", "Butylene Glycol", 4, "保湿/溶剂"),
      item("B", "PEG-40 氢化蓖麻油", "PEG-40 Hydrogenated Castor Oil", 0.35, "增溶"),
      item("B", "EDTA 二钠", "Disodium EDTA", 0.05, "螯合"),
      item("C", "苯氧乙醇/乙基己基甘油", "Phenoxyethanol, Ethylhexylglycerin", 0.8, "防腐"),
      item("C", "柠檬酸/柠檬酸钠", "Citric Acid, Sodium Citrate", 0.1, "pH 调节")
    ],
    process: "水相溶解完全后加入预溶活性与增溶体系，过滤后灌装。",
    ph: "5.0-5.7",
    viscosity: { low: "10-80 cP", medium: "100-300 cP", high: "400-900 cP" },
    packageHint: "翻盖瓶或喷雾瓶，喷雾型需做雾化和堵头测试"
  },
  cleanser: {
    label: "洁面啫喱",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 3, "保湿"),
      item("B", "椰油酰谷氨酸钠", "Sodium Cocoyl Glutamate", 8, "主表活"),
      item("B", "椰油酰胺丙基甜菜碱", "Cocamidopropyl Betaine", 6, "两性表活"),
      item("B", "癸基葡糖苷", "Decyl Glucoside", 3, "非离子表活"),
      item("C", "氯化钠", "Sodium Chloride", 0.8, "黏度调节"),
      item("C", "苯甲酸钠/山梨酸钾", "Sodium Benzoate, Potassium Sorbate", 0.8, "防腐")
    ],
    process: "表活低速加入水相，避免大量起泡；调黏后校正 pH 至弱酸区间。",
    ph: "5.5-6.2",
    viscosity: { low: "1500-3000 cP", medium: "4000-8000 cP", high: "9000-14000 cP" },
    packageHint: "软管或泵瓶，需验证起泡、冲洗感和低温析出"
  },
  sunscreen: {
    label: "防晒乳",
    base: [
      item("A", "去离子水", "Aqua", 0, "溶剂"),
      item("A", "甘油", "Glycerin", 3, "保湿"),
      item("B", "二氧化钛分散浆", "Titanium Dioxide Dispersion", 10, "物理防晒"),
      item("B", "甲氧基肉桂酸乙基己酯", "Ethylhexyl Methoxycinnamate", 6, "UVB 防晒"),
      item("B", "双-乙基己氧苯酚甲氧苯基三嗪", "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine", 2, "广谱防晒"),
      item("B", "聚羟基硬脂酸", "Polyhydroxystearic Acid", 1.2, "分散稳定"),
      item("C", "丙烯酸钠共聚物", "Sodium Acrylates Copolymer", 0.8, "稳定增稠"),
      item("D", "苯氧乙醇/乙基己基甘油", "Phenoxyethanol, Ethylhexylglycerin", 0.8, "防腐")
    ],
    process: "油相充分溶解防晒剂并分散粉体，乳化后检测粒径、成膜性和 SPF/UVA 表现。",
    ph: "5.8-6.8",
    viscosity: { low: "5000-9000 cP", medium: "10000-18000 cP", high: "20000-32000 cP" },
    packageHint: "避光软管或泵瓶，需验证防晒剂迁移、析晶和包材吸附"
  }
};

const benefitPacks = {
  hydrating: [
    item("C", "透明质酸钠", "Sodium Hyaluronate", 0.12, "长效保湿"),
    item("C", "甜菜碱", "Betaine", 2, "渗透压保湿")
  ],
  repair: [
    item("C", "泛醇", "Panthenol", 2, "屏障修护"),
    item("C", "神经酰胺复合物", "Ceramide NP, Cholesterol, Phytosphingosine", 1.2, "脂质修护")
  ],
  brightening: [
    item("C", "烟酰胺", "Niacinamide", 4, "提亮均匀肤色"),
    item("C", "3-O-乙基抗坏血酸", "3-O-Ethyl Ascorbic Acid", 1.5, "抗氧提亮")
  ],
  antiacne: [
    item("C", "锌 PCA", "Zinc PCA", 0.5, "控油"),
    item("C", "辛酰水杨酸", "Capryloyl Salicylic Acid", 0.15, "角质调理")
  ],
  antiaging: [
    item("C", "乙酰基六肽-8", "Acetyl Hexapeptide-8", 0.8, "细纹护理"),
    item("C", "腺苷", "Adenosine", 0.04, "抗皱活性")
  ],
  soothing: [
    item("C", "尿囊素", "Allantoin", 0.2, "舒缓"),
    item("C", "红没药醇", "Bisabolol", 0.15, "舒缓修红")
  ]
};

const skinAdjustments = {
  sensitive: {
    add: [item("C", "依克多因", "Ectoin", 0.5, "抗刺激保护")],
    logic: "以低刺激保湿骨架为主，叠加屏障脂质、泛醇与舒缓活性，避开香精、精油和高刺激溶剂。",
    score: 92
  },
  oily: {
    add: [item("C", "锌 PCA", "Zinc PCA", 0.25, "油脂调理"), item("C", "烟酰胺", "Niacinamide", 2, "控油提亮")],
    logic: "降低厚重油脂比例，强化控油、轻保湿和弱酸环境，减少闷肤和黏腻风险。",
    score: 88
  },
  dry: {
    add: [item("C", "海藻糖", "Trehalose", 2, "保湿保护"), item("C", "β-葡聚糖", "Beta-Glucan", 0.4, "舒缓保水")],
    logic: "提高多元醇和仿生脂质搭配，兼顾即时润泽与经皮水分流失管理。",
    score: 90
  },
  combo: {
    add: [item("C", "锌 PCA", "Zinc PCA", 0.25, "T 区油脂调理")],
    logic: "选择中等油相和轻盈增稠体系，在保湿、清爽和稳定性之间保持平衡。",
    score: 86
  },
  mature: {
    add: [item("C", "肌肽", "Carnosine", 0.5, "抗糖化"), item("C", "生育酚", "Tocopherol", 0.2, "抗氧化")],
    logic: "围绕抗氧化、细纹护理和脂质补充建立配方，同时维持温和 pH。",
    score: 89
  }
};

const textureAdjustments = {
  light: { oilyFactor: 0.82, add: [item("C", "甲基丙二醇", "Methylpropanediol", 2, "清爽保湿")] },
  silky: { oilyFactor: 1, add: [item("B", "C13-15 烷", "C13-15 Alkane", 2, "丝滑肤感")] },
  rich: { oilyFactor: 1.18, add: [item("B", "牛油果树果脂", "Butyrospermum Parkii Butter", 2, "滋润封闭")] }
};

const viscosityBoosters = {
  low: [],
  medium: [item("B", "黄原胶", "Xanthan Gum", 0.08, "黏度微调")],
  high: [item("B", "黄原胶", "Xanthan Gum", 0.18, "提高挂壁感")]
};

const ionTolerantBoosters = {
  serum: [item("B", "聚丙烯酸酯交联聚合物-6", "Polyacrylate Crosspolymer-6", 0.45, "耐离子增稠/悬浮")],
  toner: [item("B", "聚丙烯酸酯交联聚合物-6", "Polyacrylate Crosspolymer-6", 0.25, "耐离子增稠")],
  lotion: [item("C", "聚丙烯酸酯交联聚合物-6", "Polyacrylate Crosspolymer-6", 0.35, "耐离子稳定")],
  cream: [item("C", "丙烯酰二甲基牛磺酸铵/VP 共聚物", "Ammonium Acryloyldimethyltaurate/VP Copolymer", 0.45, "耐离子乳化稳定")],
  cleanser: [item("C", "羟乙基纤维素", "Hydroxyethylcellulose", 0.35, "耐盐增稠辅助")],
  sunscreen: [item("C", "聚丙烯酸酯交联聚合物-6", "Polyacrylate Crosspolymer-6", 0.45, "耐电解质/粉体悬浮")]
};

const marketNotes = {
  china: "中国大陆：复核《已使用化妆品原料目录》、特殊化妆品类别和功效宣称依据。",
  eu: "欧盟：复核防腐剂、香精过敏原、CMR 与 Annex 限制。",
  asean: "东盟：按 ASEAN Cosmetic Directive 做禁限用和标签初筛。",
  global: "通用初筛：仅用于研发筛选，需按目标上市地逐项确认。"
};

const form = document.querySelector("#briefForm");
const formulaBody = document.querySelector("#formulaBody");
const formulaTitle = document.querySelector("#formulaTitle");
const logicText = document.querySelector("#logicText");
const processText = document.querySelector("#processText");
const warningText = document.querySelector("#warningText");
const processSteps = document.querySelector("#processSteps");
const testList = document.querySelector("#testList");
const riskList = document.querySelector("#riskList");
const rationaleList = document.querySelector("#rationaleList");
const compatScore = document.querySelector("#compatScore");
const totalPercent = document.querySelector("#totalPercent");
const targetPh = document.querySelector("#targetPh");
const costEstimate = document.querySelector("#costEstimate");
const specViscosity = document.querySelector("#specViscosity");
const preservationText = document.querySelector("#preservationText");
const packagingText = document.querySelector("#packagingText");
const regulatoryText = document.querySelector("#regulatoryText");
const ionToleranceText = document.querySelector("#ionToleranceText");
const amountHeader = document.querySelector("#amountHeader");
const copyButton = document.querySelector("#copyButton");
const tabButtons = document.querySelectorAll("[data-view]");

let currentFormula = [];
let currentResult = null;
let currentView = "percent";
let currentBatchSize = 1000;

function getChecked(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function round(value) {
  return Math.round(value * 100) / 100;
}

function uniqueText(text) {
  return [...new Set(text.split("/"))].join("/");
}

function mergeItems(items) {
  const map = new Map();
  items.forEach((entry) => {
    const key = `${entry.name}|${entry.inci}`;
    const existing = map.get(key);
    if (existing) {
      existing.percent = round(existing.percent + entry.percent);
      existing.functionText = uniqueText(`${existing.functionText}/${entry.functionText}`);
      return;
    }
    map.set(key, { ...entry });
  });
  return [...map.values()];
}

function tuneForTexture(items, texture) {
  const adjustment = textureAdjustments[texture];
  const oilTokens = ["润肤", "柔润修护", "结构剂", "乳化", "滋润封闭"];
  const tuned = items.map((entry) => {
    const copy = { ...entry };
    if (oilTokens.some((token) => copy.functionText.includes(token))) {
      copy.percent = round(copy.percent * adjustment.oilyFactor);
    }
    return copy;
  });
  return tuned.concat(adjustment.add);
}

function tuneForCost(items, targetCost) {
  if (targetCost === "premium") {
    return items.concat(item("C", "依克多因", "Ectoin", 0.3, "高端舒缓加成"));
  }
  if (targetCost !== "low") {
    return items;
  }
  const expensive = ["神经酰胺复合物", "乙酰基六肽-8", "3-O-乙基抗坏血酸", "依克多因", "辛酰水杨酸"];
  return items.map((entry) => {
    if (expensive.includes(entry.name)) {
      return { ...entry, percent: round(entry.percent * 0.55), functionText: `${entry.functionText}/经济版下调` };
    }
    return entry;
  });
}

function normalizeWater(items) {
  const nonWaterTotal = items.reduce((sum, entry) => sum + (entry.name === "去离子水" ? 0 : entry.percent), 0);
  return items.map((entry) => (entry.name === "去离子水" ? { ...entry, percent: round(100 - nonWaterTotal) } : entry));
}

function replaceWeakThickeners(items) {
  return items.map((entry) => {
    if (entry.name === "卡波姆") {
      return item(entry.phase, "聚丙烯酸酯交联聚合物-6", "Polyacrylate Crosspolymer-6", Math.max(entry.percent, 0.35), "耐离子增稠/替代卡波姆");
    }
    return entry;
  });
}

function buildFormula(data) {
  const type = productTypes[data.productType];
  const skin = skinAdjustments[data.skinType];
  let items = [...type.base];

  data.benefits.forEach((benefit) => {
    items = items.concat(benefitPacks[benefit] || []);
  });

  items = items.concat(skin.add);
  items = items.concat(viscosityBoosters[data.viscosity]);

  if (data.constraints.includes("ionTolerant")) {
    items = replaceWeakThickeners(items).concat(ionTolerantBoosters[data.productType] || []);
  }

  items = tuneForTexture(items, data.texture);
  items = tuneForCost(mergeItems(items), data.targetCost);

  if (data.constraints.includes("siliconeFree")) {
    items = items.filter((entry) => !entry.inci.toLowerCase().includes("dimethicone"));
  }

  items = normalizeWater(mergeItems(items));
  items.sort((a, b) => a.phase.localeCompare(b.phase) || b.percent - a.percent);

  const totalCost = estimateCost(items);
  const score = scoreFormula(data, skin.score, totalCost);

  return {
    data,
    items,
    title: `${skinLabel(data.skinType)}${benefitLabel(data.benefits)}${type.label}`,
    logic: skin.logic,
    process: type.process,
    warning: warningFor(data),
    score,
    ph: type.ph,
    viscosity: type.viscosity[data.viscosity],
    preservation: preservationFor(data),
    packaging: packageFor(data, type),
    regulatory: regulatoryFor(data),
    ionTolerance: ionToleranceFor(data, items),
    cost: totalCost,
    rationale: rationaleFor(data),
    risks: risksFor(data)
  };
}

function estimateCost(items) {
  return round(items.reduce((sum, entry) => sum + ((ingredientCosts[entry.name] || 60) * entry.percent) / 100, 0));
}

function scoreFormula(data, baseScore, totalCost) {
  let score = baseScore - Math.max(0, data.benefits.length - 3) * 3;
  if (data.packaging === "jar" && data.productType !== "cream") score -= 4;
  if (data.targetCost === "low" && totalCost > 35) score -= 3;
  if (data.benefits.includes("antiacne") && data.skinType === "sensitive") score -= 5;
  if (data.customNeed.trim()) score += 1;
  return Math.max(68, Math.min(96, score));
}

function skinLabel(value) {
  return {
    sensitive: "敏感肌",
    oily: "油痘肌",
    dry: "干皮",
    combo: "混合肌",
    mature: "熟龄肌"
  }[value];
}

function benefitLabel(benefits) {
  const labels = {
    hydrating: "保湿",
    repair: "修护",
    brightening: "提亮",
    antiacne: "净痘",
    antiaging: "抗老",
    soothing: "舒缓"
  };
  return benefits.slice(0, 2).map((benefit) => labels[benefit]).join("");
}

function preservationFor(data) {
  if (data.productType === "cleanser") return "弱酸表活体系防腐，关注高表活兼容";
  if (data.packaging === "jar") return "广口罐高挑战，建议提高验证强度";
  if (data.constraints.includes("alcoholFree")) return "无乙醇温和广谱体系";
  return "常规广谱防腐体系";
}

function packageFor(data, type) {
  const labels = { pump: "泵瓶", dropper: "滴管", jar: "广口罐", tube: "软管" };
  if (data.packaging === "jar") return `${labels[data.packaging]}，重点验证二次污染`;
  return `${labels[data.packaging]}，${type.packageHint}`;
}

function regulatoryFor(data) {
  if (data.productType === "sunscreen") return "防晒类重点复核";
  if (data.benefits.includes("brightening")) return "提亮/美白宣称需留证";
  if (data.benefits.includes("antiacne")) return "祛痘宣称边界需复核";
  return "普通护肤初筛通过";
}

function ionToleranceFor(data, items) {
  const names = items.map((entry) => entry.name);
  if (names.includes("聚丙烯酸酯交联聚合物-6")) return "高：优先适配盐、酸、烟酰胺体系";
  if (names.includes("丙烯酰二甲基牛磺酸铵/VP 共聚物")) return "中高：需验证高盐降黏";
  if (names.includes("卡波姆")) return "中：高电解质需谨慎";
  if (names.includes("羟乙基纤维素") || names.includes("黄原胶")) return "高：非离子胶体耐盐较好";
  return data.constraints.includes("ionTolerant") ? "待验证" : "常规";
}

function warningFor(data) {
  const notes = ["方案仅作研发初稿，量产前必须完成稳定性、防腐挑战、功效和法规复核。"];
  if (data.benefits.includes("antiacne")) notes.push("角质调理思路需复核限量、刺激性和宣称边界。");
  if (data.productType === "sunscreen") notes.push("防晒产品必须做 SPF、UVA、耐水、光稳定和人体安全评价。");
  if (data.packaging === "jar") notes.push("广口罐二次污染风险更高，防腐挑战建议加严。");
  if (data.customNeed.trim()) notes.push(`补充需求已记录：${data.customNeed.trim()}`);
  return notes.join("");
}

function rationaleFor(data) {
  const points = [
    "水相保湿骨架由甘油和二醇类建立，兼顾成本、肤感和活性物溶解。",
    "胶体或聚合物用于控制流变，黏度目标会影响黄原胶、纤维素或聚合物比例。",
    "防腐体系按剂型和包材风险设置，广口罐、喷雾、表活体系需单独验证。"
  ];
  if (data.benefits.includes("repair")) points.push("修护方向加入泛醇和神经酰胺复合物，覆盖水合作用和脂质补充。");
  if (data.benefits.includes("brightening")) points.push("提亮方向使用烟酰胺搭配乙基 VC，需关注 pH、变色和宣称资料。");
  if (data.benefits.includes("antiacne")) points.push("净痘方向加入锌 PCA 与 LHA 思路，敏感肌需降低刺激并做斑贴。");
  if (data.targetCost === "low") points.push("经济版会压低高价活性物比例，保留骨架稳定性优先。");
  if (data.targetCost === "premium") points.push("高端版提高特色活性权重，但仍需避免过度堆料影响稳定性。");
  if (data.constraints.includes("ionTolerant")) points.push("耐离子模式优先选择 Sepimax Zen、Aristoflex、HEC 或黄原胶等结构。");
  return points;
}

function risksFor(data) {
  const risks = [
    marketNotes[data.market],
    "建议做 45°C、常温、低温、冻融、离心稳定性观察，并记录 pH、黏度、气味和颜色。",
    "防腐挑战需覆盖成品配方、目标包材和实际灌装条件。"
  ];
  if (data.productType === "sunscreen") risks.push("防晒剂组合仅为方向，SPF 和 UVA 不能由配方表直接推断。");
  if (data.benefits.includes("brightening")) risks.push("提亮或美白相关宣称需要人体或文献证据支持，备案资料需提前规划。");
  if (data.benefits.includes("antiacne")) risks.push("祛痘/控油宣称要避免药品化表述，酸类或 LHA 需核查目标市场限量。");
  if (data.skinType === "sensitive") risks.push("敏感肌产品建议增加封闭斑贴、累积刺激和消费者使用测试。");
  if (data.constraints.includes("ionTolerant")) {
    risks.push("耐离子性需做 0.2%、0.5%、1.0% NaCl 或目标活性物加入后的黏度保持率曲线。");
  }
  return risks;
}

function renderFormula(result) {
  currentResult = result;
  currentFormula = result.items;
  formulaTitle.textContent = result.title;
  logicText.textContent = result.logic;
  processText.textContent = result.process;
  warningText.textContent = result.warning;
  compatScore.textContent = result.score;
  targetPh.textContent = result.ph;
  costEstimate.textContent = `¥${result.cost.toFixed(1)}`;
  specViscosity.textContent = result.viscosity;
  preservationText.textContent = result.preservation;
  packagingText.textContent = result.packaging;
  regulatoryText.textContent = result.regulatory;
  ionToleranceText.textContent = result.ionTolerance;
  totalPercent.textContent = `${currentFormula.reduce((sum, entry) => sum + entry.percent, 0).toFixed(2)}%`;

  renderTable();
  renderList(rationaleList, result.rationale);
  renderList(riskList, result.risks);
  renderProcess();
  renderTests();
}

function renderTable() {
  amountHeader.textContent = currentView === "percent" ? "%" : "g";
  formulaBody.innerHTML = currentFormula
    .map((entry) => {
      const amount = currentView === "percent" ? `${entry.percent.toFixed(2)}%` : `${((entry.percent / 100) * currentBatchSize).toFixed(2)}`;
      const cost = ingredientCosts[entry.name] || 60;
      return `
        <tr>
          <td><span class="phase">${entry.phase}</span></td>
          <td><div class="material-name">${entry.name}</div></td>
          <td class="inci">${entry.inci}</td>
          <td class="numeric">${amount}</td>
          <td>${entry.functionText}</td>
          <td>${entry.grade || "按供应商 TDS 选型"}</td>
          <td>${entry.ion ? `${entry.ion}，${entry.note}` : "无特殊耐离子要求"}</td>
          <td class="numeric">¥${cost}</td>
        </tr>
      `;
    })
    .join("");
}

function renderList(target, items) {
  target.innerHTML = items.map((itemText) => `<li>${itemText}</li>`).join("");
}

function renderProcess() {
  const phases = [...new Set(currentFormula.map((entry) => entry.phase))].join("、");
  const extra = currentResult.data.productType === "cleanser"
    ? "表活体系全程避免高速卷气，消泡后再测黏度。"
    : "乳化或增稠完成后至少静置 12 小时再复测黏度。";
  renderList(processSteps, [
    `按 ${phases} 阶段分别预混，粉体和胶体先用多元醇润湿分散。`,
    "需要加热乳化的体系先完成水油相升温，再均质 2-4 分钟并转低速搅拌。",
    "45°C 以下加入热敏活性、防腐剂和 pH 调节剂，搅拌至完全均一。",
    extra,
    "记录外观、气味、pH、黏度、离心、冷热循环和包材相容性结果。"
  ]);
}

function renderTests() {
  renderList(testList, [
    "样品编号、批量、操作者、设备型号、搅拌速度和温度曲线",
    "pH、黏度、密度、外观、气味、颜色、离心结果",
    "48 小时、7 天、14 天、1 个月稳定性观察",
    "微生物限度、防腐挑战、包材相容性",
    "功效评价、斑贴测试、宣称与备案资料"
  ]);
}

function readForm() {
  const formData = new FormData(form);
  return {
    productType: formData.get("productType"),
    skinType: formData.get("skinType"),
    market: formData.get("market"),
    targetCost: formData.get("targetCost"),
    texture: formData.get("texture"),
    viscosity: formData.get("viscosity"),
    packaging: formData.get("packaging"),
    customNeed: formData.get("customNeed") || "",
    batchSize: Number(formData.get("batchSize") || 1000),
    benefits: getChecked("benefits"),
    constraints: getChecked("constraints")
  };
}

function regenerate() {
  const data = readForm();
  currentBatchSize = data.batchSize;
  renderFormula(buildFormula(data));
}

function buildCopyText() {
  const rows = currentFormula
    .map((entry) => `${entry.phase}\t${entry.name}\t${entry.inci}\t${entry.percent.toFixed(2)}%\t${entry.functionText}\t${entry.grade || ""}\t${entry.ion || ""}`)
    .join("\n");
  return `${currentResult.title}
适配分：${currentResult.score}
目标 pH：${currentResult.ph}
建议黏度：${currentResult.viscosity}
估算原料成本：¥${currentResult.cost.toFixed(1)}/kg

阶段\t原料\tINCI\t百分比\t作用\t推荐牌号\t耐离子
${rows}

工艺提示：${currentResult.process}
耐离子性：${currentResult.ionTolerance}
开发提示：${currentResult.warning}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  regenerate();
});

form.addEventListener("change", regenerate);
form.addEventListener("input", (event) => {
  if (event.target.name === "batchSize" || event.target.name === "customNeed") regenerate();
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    currentView = button.dataset.view;
    renderTable();
  });
});

copyButton.addEventListener("click", async () => {
  const text = buildCopyText();
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "已复制";
  } catch {
    copyButton.textContent = "复制受限";
  }
  window.setTimeout(() => {
    copyButton.textContent = "复制方案";
  }, 1600);
});

regenerate();
