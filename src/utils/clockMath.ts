/** 1〜12 のじかん、0〜59 のふん に正規化 */
export function normalizeClockTime(hour: number, minute: number): {
  hour: number;
  minute: number;
} {
  let total = hour * 60 + minute;
  total = ((total % (12 * 60)) + 12 * 60) % (12 * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const outH = h === 0 ? 12 : h;
  return { hour: outH, minute: m };
}

/** ふんをたす（まいなす） */
export function addMinutes(
  hour: number,
  minute: number,
  deltaMinutes: number
): { hour: number; minute: number } {
  let total = hour * 60 + minute + deltaMinutes;
  total = ((total % (12 * 60)) + 12 * 60) % (12 * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return { hour: h === 0 ? 12 : h, minute: m };
}

/**
 * ドラッグでふんが「12」をまたいだとき、じかんを ±1
 * まえのふんとあたらしいふんのさをみて判定
 */
export function adjustHourOnMinuteCross12(
  prevHour: number,
  prevMinute: number,
  newMinute: number
): number {
  const diff = newMinute - prevMinute;
  if (diff > 30) {
    return prevHour - 1;
  }
  if (diff < -30) {
    return prevHour + 1;
  }
  return prevHour;
}

/** じかんを 1〜12 に丸める（12 をまたぐとき） */
export function normalizeHour(hour: number): number {
  let h = hour % 12;
  if (h <= 0) h += 12;
  return h;
}

/** えんしゅつよう：ちょくせんじょうのかくど（12 を 0°、みぎまわり） */
export function minuteAngleDegrees(minute: number): number {
  return minute * 6;
}

/** たんしん：じかん + ふん でなめらかに（30° + 0.5°/ふん） */
export function hourAngleDegrees(hour: number, minute: number): number {
  const h12 = hour % 12;
  return h12 * 30 + minute * 0.5;
}

/**
 * タッチざひょうからふん（0〜59）へ。
 * 12 がうえ、みぎまわりがふんのふえるほうこう。
 */
export function angleToMinute(
  centerX: number,
  centerY: number,
  clientX: number,
  clientY: number
): number {
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  const rad = Math.atan2(dy, dx);
  let deg = (rad * 180) / Math.PI;
  deg += 90;
  if (deg < 0) deg += 360;
  const minute = Math.round(deg / 6) % 60;
  return minute;
}
