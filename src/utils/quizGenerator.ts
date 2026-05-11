import { addMinutes } from "./clockMath";

export type QuizData = {
  prompt: string;
  startHour: number;
  startMinute: number;
  deltaMinutes: number;
  answerHour: number;
  answerMinute: number;
  hints: [string, string, string];
};

function rnd(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function padJPHour(h: number): string {
  return `${h}`;
}

function padJPMinute(m: number): string {
  return `${m}`;
}

/** レベル1：ちょうど・はん（スタートはだいたいまるいじかん） */
function genLevel1(): QuizData {
  const kinds = ["exact", "half"] as const;
  const kind = kinds[rnd(0, 1)];
  const hour = rnd(1, 12);

  if (kind === "exact") {
    const answerHour = hour;
    const answerMinute = 0;
    const hints: [string, string, string] = [
      `ちょうどのときは、ながいはりが「12」のところだよ。`,
      `ちいさいはりは、じぶんのすうじ「${padJPHour(answerHour)}」をさしてるかな？`,
      `せいかいは「${padJPHour(answerHour)}じちょうど」だよ！`,
    ];
    return {
      prompt: `${padJPHour(hour)}じちょうどにしてね！`,
      startHour: rnd(1, 12),
      startMinute: rnd(0, 1) ? 17 : 43,
      deltaMinutes: 0,
      answerHour,
      answerMinute,
      hints,
    };
  }

  const answerMinute = 30;
  const answerHour = hour;
  const hints: [string, string, string] = [
    `はんぶんは「30ぷん」のことだよ。ながいはりは「6」のへんね。`,
    `ちいさいはりは、くるっとみじかいけど、「${padJPHour(answerHour)}じ」と「つぎのじ」のまんなかあたりだよ。`,
    `せいかいは「${padJPHour(answerHour)}じ30ぷん」だよ！`,
  ];
  return {
    prompt: `${padJPHour(hour)}じはん（30ぷん）にしてね！`,
    startHour: rnd(1, 12),
    startMinute: 10,
    deltaMinutes: 0,
    answerHour,
    answerMinute,
    hints,
  };
}

/** レベル2：〇ぷんあと / まえ */
function genLevel2(): QuizData {
  const hour = rnd(1, 12);
  const startMinute = rnd(0, 11) * 5;
  const deltaChoices = [10, 15, 20, 25, 30, 40, 45, 50];
  const delta = deltaChoices[rnd(0, deltaChoices.length - 1)];
  const sign = rnd(0, 1) === 1 ? 1 : -1;
  const deltaMinutes = sign * delta;

  const { hour: ah, minute: am } = addMinutes(hour, startMinute, deltaMinutes);

  const verb = deltaMinutes >= 0 ? "あと" : "まえ";
  const absD = Math.abs(deltaMinutes);

  const hints: [string, string, string] = [
    `いまのばめんは「${padJPHour(hour)}じ${padJPMinute(startMinute)}ぷん」だね。ながいはりは「${padJPMinute(startMinute)}ぷん」のところにあるよ。`,
    `${verb === "あと" ? "すすめる" : "もどす"}ひょうは「${absD}ぷん」！ちょっとずつかぞえてみよう。`,
    `だんだんと「${padJPHour(ah)}じ${padJPMinute(am)}ぷん」にちかづいてるよ。せいかいはそのじかん！`,
  ];

  return {
    prompt: `${padJPHour(hour)}じ${padJPMinute(startMinute)}ぷんの${absD}ぷん${verb}は？`,
    startHour: hour,
    startMinute,
    deltaMinutes,
    answerHour: ah,
    answerMinute: am,
    hints,
  };
}

/** レベル3：じかんとぷんをくみあわせ */
function genLevel3(): QuizData {
  const hour = rnd(1, 12);
  const startMinute = rnd(0, 5) * 5;
  const extraHours = rnd(1, 3);
  const extraMins = rnd(0, 5) * 5;
  const deltaMinutes = extraHours * 60 + extraMins;
  const sign = rnd(0, 1) === 1 ? 1 : -1;
  const totalDelta = sign * deltaMinutes;

  const { hour: ah, minute: am } = addMinutes(hour, startMinute, totalDelta);

  const verb = totalDelta >= 0 ? "あと" : "まえ";
  const hints: [string, string, string] = [
    `まずは「${padJPHour(hour)}じ${padJPMinute(startMinute)}ぷん」のばしょをおぼえよう。ながいはりがポイントだよ。`,
    `つぎに「${extraHours}じかん${extraMins}ぷん」を${verb === "あと" ? "たす" : "ひく"}イメージだよ。`,
    `じかんは「ぷん」を60こあつめたもの。だんだん「${padJPHour(ah)}じ${padJPMinute(am)}ぷん」になるよ！`,
  ];

  const absH = Math.floor(Math.abs(totalDelta) / 60);
  const absM = Math.abs(totalDelta) % 60;
  let mid = "";
  if (absH > 0 && absM > 0)
    mid = `${absH}じかん${absM}ぷん`;
  else if (absH > 0) mid = `${absH}じかん`;
  else mid = `${absM}ぷん`;

  return {
    prompt: `${padJPHour(hour)}じ${padJPMinute(startMinute)}ぷんの${mid}${verb}は？`,
    startHour: hour,
    startMinute,
    deltaMinutes: totalDelta,
    answerHour: ah,
    answerMinute: am,
    hints,
  };
}

export function generateQuizForLevel(level: number): QuizData {
  if (level <= 1) return genLevel1();
  if (level === 2) return genLevel2();
  return genLevel3();
}
