import type { DimensionId, DimensionScore, ResultLevel } from "@/types/assessment";

export const resultLevels: ResultLevel[] = [
  {
    range: "25-49",
    title: "关系整体较稳定，但仍有细节可以优化",
    tone: "stable",
    description:
      "你们的关系里仍然有可以沟通和修复的空间，日常压力可能存在，但还没有明显占据关系的大部分感受。现在适合把小的不舒服及时说清楚，避免它们慢慢累积成更难处理的失望。",
  },
  {
    range: "50-74",
    title: "关系中已有一些压力信号，建议及时调整",
    tone: "notice",
    description:
      "你可能已经感到某些问题反复出现：不是每天都很糟，但一碰到关键话题就容易卡住。这个阶段很适合趁双方还愿意谈，把沟通、责任和边界重新梳理一遍。",
  },
  {
    range: "75-99",
    title: "关系进入明显消耗阶段，需要系统梳理问题",
    tone: "strain",
    description:
      "这段关系可能已经让你花了很多力气去忍、解释、提醒或自我消化。问题未必是没有感情，而是长期没有被处理的失望和沟通失败，正在一点点消耗亲密感。",
  },
  {
    range: "100-125",
    title: "关系压力较高，建议尽快寻求专业支持或做深度沟通",
    tone: "support",
    description:
      "你们可能已经不只是偶尔争执，而是进入了比较固定的消耗模式。此时继续靠忍耐、等待或一次道歉，往往很难真正改变，更需要把问题拆开看清楚。",
  },
];

const dimensionReportCopy: Record<DimensionId, string> = {
  communication:
    "这通常说明双方不是完全没有感情，而是已经形成了无效沟通模式。很多话一出口就被听成指责，真正的需求反而被情绪盖住了。",
  intimacy:
    "这可能意味着关系正在从亲密关系变成事务合作关系。日子照常过，但分享、关心和被在意的感觉正在变少。",
  responsibility:
    "这通常意味着一方长期处在过度承担的位置。真正累人的不只是做了多少事，还有没人看见、没人一起扛的感觉。",
  trust:
    "这说明安全感可能正在被反复消耗。你在意的未必只是某一件事，而是承诺、边界和透明度是否还能让人安心。",
  conflict:
    "这提示问题已经不是单次争吵，而是重复性关系模式。你们可能都知道会吵，却很难改变争吵开始和结束的方式。",
};

export const futureImpactCopy = [
  "沟通可能会越来越少，因为每次开口都像是在冒险。",
  "一些小事更容易突然爆发，背后其实是长期没被处理的委屈。",
  "亲密感可能继续下降，双方更容易把生活过成分工和配合。",
  "彼此可能会用冷漠、沉默或少期待来保护自己。",
  "问题可能从“还能谈”慢慢变成“不想谈”，修复成本也会变高。",
];

export const actionCopy = [
  "先停止争对错，改为描述感受和需求：这件事让我感到什么，我希望下次可以怎样。",
  "找一个不吵架的时间，只复盘一个具体问题：它怎么开始、哪里失控、下次谁可以做什么。",
  "如果同类问题已经反复超过 3 个月，建议做一次系统关系梳理，而不是只等下一次道歉。",
];

export const ctaCopy = {
  title: "下一步，可以先把问题拆清楚",
  paragraphs: [
    "你们的问题未必是“不爱了”，更可能是长期没有被处理的失望、委屈和沟通失败，正在一点点消耗关系。",
    "如果这些情况已经反复出现，靠忍、靠等、靠一次道歉，通常很难真正改变。你们可能需要的不是再吵一次，而是把问题拆开，看清楚到底卡在沟通、责任、信任还是情感连接上。",
    "你可以先做一次关系梳理，看看你们现在最需要修复的地方在哪里。",
  ],
  buttons: [
    "查看我的关系修复建议",
    "预约一次婚姻关系梳理",
    "和老师聊聊我的具体情况",
    "领取一份沟通改善方案",
  ],
};

export function getResultLevel(totalScore: number): ResultLevel {
  if (totalScore <= 49) {
    return resultLevels[0];
  }

  if (totalScore <= 74) {
    return resultLevels[1];
  }

  if (totalScore <= 99) {
    return resultLevels[2];
  }

  return resultLevels[3];
}

export function getDimensionReportCopy(dimensionId: DimensionId): string {
  return dimensionReportCopy[dimensionId];
}

export function getRelationshipOverview(result: {
  level: ResultLevel;
  topDimensions: DimensionScore[];
}): string {
  const [first, second] = result.topDimensions;
  const topLabels = [first?.dimension.label, second?.dimension.label]
    .filter(Boolean)
    .join("和");

  return `${result.level.description} 从你的作答看，${topLabels}是当前更值得优先照看的部分。`;
}
