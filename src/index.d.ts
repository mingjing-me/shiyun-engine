/**
 * shiyun-engine 类型声明
 * 覆盖公开导出的函数与主要返回结构。
 * 返回对象中未显式列出的字段以索引签名兜底，避免因新增字段导致类型报错。
 */

export declare const WUXING: readonly ['木', '火', '土', '金', '水'];
export type Wuxing = (typeof WUXING)[number];

export interface EraYearInfo {
  era: string;
  eraRange: [number, number];
  element: string;
  phase?: string;
  phaseNote?: string;
  [key: string]: unknown;
}

export declare function eraYears(year: number): EraYearInfo;

export interface EraSupplyInfo {
  gives: readonly string[];
  texture: string;
  note: string;
  [key: string]: unknown;
}

export declare function eraSupply(
  era: '七运' | '八运' | '九运' | '一运' | string,
): EraSupplyInfo;

export interface CongGe {
  isCong: boolean;
  wangElement?: Wuxing | null;
  joint?: string;
}

export interface FlowSignals {
  shuMu?: boolean;
  xieJin?: boolean;
  runShui?: boolean;
  blocked?: boolean;
  metalWaterLinked?: boolean;
  voidHeavy?: boolean;
  huaGai?: boolean;
}

export interface ClassifyEraInput {
  wuxingScore: Partial<Record<Wuxing, number>>;
  dayMasterWuxing: Wuxing;
  isStrong?: boolean | null;
  hanNuan?: '寒' | '燥' | '湿' | '中和';
  congGe?: CongGe;
  flow?: FlowSignals;
}

export interface ClassifyEraResult {
  needsEarth?: boolean;
  dryOverload?: boolean;
  baYun?: string;
  baYunKey?: string;
  jiuYun?: Record<string, unknown>;
  keys: string[];
  [key: string]: unknown;
}

export interface ClassifyEraOptions {
  yongOverride?: Record<string, unknown> | string | null;
  [key: string]: unknown;
}

export declare function classifyEra(
  input: ClassifyEraInput,
  opts?: ClassifyEraOptions,
): ClassifyEraResult;

export interface DaYunSegment {
  ganZhi: string;
  startYear: number;
  endYear: number;
}

export interface DaYunOverlay extends DaYunSegment {
  spans: readonly string[];
  sweetSpot?: boolean;
  note?: string;
  [key: string]: unknown;
}

export declare function overlayDaYun(
  daYunList: readonly DaYunSegment[],
  currentYear: number,
): DaYunOverlay[];

export declare const YEAR_NOTES: readonly Record<string, unknown>[];

export declare function yearNoteOf(year: number): Record<string, unknown> | undefined;

export interface YearMarkers {
  isSummaryYear?: boolean;
  window?: string;
  level?: number;
  notes?: readonly string[];
  yearNote?: Record<string, unknown>;
  [key: string]: unknown;
}

export declare function yearMarkers(year: number): YearMarkers;
