import type { Dimension, DimensionId, Question } from "@/types/assessment";

export const dimensions: Dimension[] = [
  {
    id: "communication",
    label: "沟通困境",
    shortLabel: "沟通",
    description: "说不到一起、冷战、翻旧账和需求得不到回应",
  },
  {
    id: "intimacy",
    label: "情感疏离",
    shortLabel: "情感",
    description: "像室友、分享欲下降、缺少关心和不被重视",
  },
  {
    id: "responsibility",
    label: "责任失衡",
    shortLabel: "责任",
    description: "家务育儿、经济压力、家庭边界和过度承担",
  },
  {
    id: "trust",
    label: "信任与边界",
    shortLabel: "信任",
    description: "手机隐私、异性边界、承诺落空和安全感下降",
  },
  {
    id: "conflict",
    label: "冲突循环",
    shortLabel: "冲突",
    description: "反复争吵、道歉后不改变、冷暴力和问题复发",
  },
];

export const dimensionAdvice: Record<DimensionId, string> = {
  communication:
    "先把一次对话缩小到一个具体场景，少争谁对谁错，多说这件事让你感到什么、你希望下次怎样。",
  intimacy:
    "不要急着追问还爱不爱，可以先从每天一个真实的关心开始，让关系重新有一点被看见的感觉。",
  responsibility:
    "把看不见的付出写下来，一起重新分配家务、育儿、经济和家庭沟通中的具体责任。",
  trust:
    "与其反复查证，不如把边界说清楚：哪些事会伤害安全感，哪些承诺需要被稳定兑现。",
  conflict:
    "如果同一个问题总是循环，先暂停升级情绪，再复盘争吵是如何开始、如何失控、如何收场的。",
};

export const questions: Question[] = [
  {
    id: "q1",
    dimensionId: "communication",
    text: "你们明明想把事情说清楚，最后却常常变成互相指责或提高音量。",
  },
  {
    id: "q2",
    dimensionId: "communication",
    text: "你表达过自己的需求，但对方像是听见了，却没有真正回应或改变。",
  },
  {
    id: "q3",
    dimensionId: "communication",
    text: "一谈到钱、孩子、家务或双方父母，话题很快就会变得紧张。",
  },
  {
    id: "q4",
    dimensionId: "communication",
    text: "争执时，你们会把以前的委屈重新翻出来，越说越远。",
  },
  {
    id: "q5",
    dimensionId: "communication",
    text: "你们会用沉默、冷处理或各忙各的方式结束一次不舒服的沟通。",
  },
  {
    id: "q6",
    dimensionId: "intimacy",
    text: "你们住在一起、生活也照常运转，但很多时候更像合租室友。",
  },
  {
    id: "q7",
    dimensionId: "intimacy",
    text: "你遇到开心或难过的事，第一反应已经不太想和对方分享。",
  },
  {
    id: "q8",
    dimensionId: "intimacy",
    text: "你很少从对方那里感到主动的关心、惦记或情绪上的支持。",
  },
  {
    id: "q9",
    dimensionId: "intimacy",
    text: "你会觉得自己在这段关系里像背景板，事情有人做，但感受没人问。",
  },
  {
    id: "q10",
    dimensionId: "intimacy",
    text: "你们之间的拥抱、亲近、玩笑或轻松聊天比以前明显少了。",
  },
  {
    id: "q11",
    dimensionId: "responsibility",
    text: "家务、育儿或家庭琐事长期主要落在你一个人身上。",
  },
  {
    id: "q12",
    dimensionId: "responsibility",
    text: "你们谈到经济压力时，很容易变成谁付出更多、谁更不容易。",
  },
  {
    id: "q13",
    dimensionId: "responsibility",
    text: "双方父母或原生家庭介入时，你感觉伴侣没有和你站在同一边处理问题。",
  },
  {
    id: "q14",
    dimensionId: "responsibility",
    text: "你提醒对方承担责任时，对方常用忙、累、不会做或以后再说来回避。",
  },
  {
    id: "q15",
    dimensionId: "responsibility",
    text: "你经常觉得自己不仅在做事，还要负责提醒、安排和收拾后果。",
  },
  {
    id: "q16",
    dimensionId: "trust",
    text: "你会因为对方手机、聊天记录或社交动态而感到不安。",
  },
  {
    id: "q17",
    dimensionId: "trust",
    text: "对方和异性的互动边界，曾让你觉得被忽视或不被尊重。",
  },
  {
    id: "q18",
    dimensionId: "trust",
    text: "对方答应过的事反复落空，让你越来越难相信下一次会不一样。",
  },
  {
    id: "q19",
    dimensionId: "trust",
    text: "你发现过隐瞒、回避说明或前后说法不一致的情况。",
  },
  {
    id: "q20",
    dimensionId: "trust",
    text: "你在关系里越来越需要确认、追问或试探，才能让自己稍微安心。",
  },
  {
    id: "q21",
    dimensionId: "conflict",
    text: "你们为同一类问题吵过很多次，但每次都像从头再来。",
  },
  {
    id: "q22",
    dimensionId: "conflict",
    text: "对方道歉后短时间会好一点，但过不了多久又回到原来的样子。",
  },
  {
    id: "q23",
    dimensionId: "conflict",
    text: "你们吵架时容易情绪爆发，说出事后也觉得很伤人的话。",
  },
  {
    id: "q24",
    dimensionId: "conflict",
    text: "冲突后，有一方会长时间不理人、不回应，直到事情被拖过去。",
  },
  {
    id: "q25",
    dimensionId: "conflict",
    text: "你能预感某些问题迟早还会再爆发，只是不知道什么时候。",
  },
];
