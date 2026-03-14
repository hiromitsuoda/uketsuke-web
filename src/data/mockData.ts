export type UketsukeRecord = {
  id: number;
  ukeireBi: string;
  youbi: string;
  ukeireSaki: string;
  seikyuCode: string;
  seikyuSaki: string;
  hanpanCode: string;
  hanpan: string;
  torihikiCode: string;
  haishutsJigyosho: string;
  soJu: string;
  shurui: string;
  nishisugata: string;
  suryo: string;
  tani: string;
  star: string;
  shurui2: string;
  nishisugata2: string;
  ukeireBitKigo: string;
};

export const mockRecords: UketsukeRecord[] = [
  {
    id: 1, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "4", seikyuSaki: "ジャパンウェイスト㈱",
    hanpanCode: "4", hanpan: "日本ケミテック",
    torihikiCode: "C04023", haishutsJigyosho: "武州製薬",
    soJu: "アルカリ", shurui: "ローリー", nishisugata: "",
    suryo: "10.0", tani: "t", star: "", shurui2: "19", nishisugata2: "廃酸",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 2, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "3", seikyuSaki: "舟田興業",
    hanpanCode: "3", hanpan: "舟田興業",
    torihikiCode: "C03250", haishutsJigyosho: "共立",
    soJu: "アルカリ", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 3, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "33", seikyuSaki: "青木油脂工業",
    hanpanCode: "3", hanpan: "舟田興業",
    torihikiCode: "C33829", haishutsJigyosho: "青木油脂工業",
    soJu: "アルカリ", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 4, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "33", seikyuSaki: "日環",
    hanpanCode: "3", hanpan: "舟田興業",
    torihikiCode: "C33609", haishutsJigyosho: "日本乳化剤",
    soJu: "アルカリ", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 5, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "4", seikyuSaki: "ジャパンウェイスト㈱",
    hanpanCode: "4", hanpan: "日本ケミテック",
    torihikiCode: "C04016", haishutsJigyosho: "第一石鹸",
    soJu: "アルカリ", shurui: "ローリー", nishisugata: "",
    suryo: "10.0", tani: "t", star: "午前", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 6, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "3", seikyuSaki: "舟田興業",
    hanpanCode: "3", hanpan: "舟田興業",
    torihikiCode: "C03135", haishutsJigyosho: "ピー・アンド・ジー",
    soJu: "JOY", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 7, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "4", seikyuSaki: "ジャパンウェイスト㈱",
    hanpanCode: "4", hanpan: "日本ケミテック",
    torihikiCode: "C04047", haishutsJigyosho: "金属被膜研究",
    soJu: "無電解ニッ", shurui: "ローリー", nishisugata: "",
    suryo: "4.0", tani: "t", star: "", shurui2: "19", nishisugata2: "廃酸",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 8, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "16", seikyuSaki: "エスアール",
    hanpanCode: "16", hanpan: "エスアール",
    torihikiCode: "C16025", haishutsJigyosho: "カーリット 群馬",
    soJu: "過塩素酸ニ", shurui: "ローリー", nishisugata: "",
    suryo: "9.0", tani: "t", star: "", shurui2: "19", nishisugata2: "廃酸",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 9, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "16", seikyuSaki: "エスアール",
    hanpanCode: "16", hanpan: "エスアール",
    torihikiCode: "C16035", haishutsJigyosho: "サンヨーメディカル①",
    soJu: "KB廃液", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
  {
    id: 10, ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク",
    seikyuCode: "16", seikyuSaki: "エスアール",
    hanpanCode: "16", hanpan: "エスアール",
    torihikiCode: "C16035", haishutsJigyosho: "サンヨーメディカル②",
    soJu: "KB廃液", shurui: "ローリー", nishisugata: "",
    suryo: "12.0", tani: "t", star: "", shurui2: "18", nishisugata2: "廃アルカリ",
    ukeireBitKigo: "1 kg a 廃液タンク"
  },
];

export type SummaryRecord = {
  ukeireBi: string;
  youbi: string;
  ukeireSaki: string;
  goukeiSu: number;
};

export const summaryRecords: SummaryRecord[] = [
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "廃液タンク", goukeiSu: 133 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "手選別-2（缶）", goukeiSu: 60 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "ドラム", goukeiSu: 192 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "医療廃棄", goukeiSu: 35 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "医療廃棄", goukeiSu: 17 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "委託", goukeiSu: 1 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "油缶ビット", goukeiSu: 21 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "雑缶ビット小", goukeiSu: 8 },
  { ukeireBi: "2026/02/19", youbi: "木", ukeireSaki: "雑缶ビット大", goukeiSu: 5 },
];

export const moegara = ["茨葉", "三山", "く(とちぎ)", "セイ", "琵琶", "日環"];

export const shurui_kigo = [
  { no: 1, name: "紙屑" },
  { no: 2, name: "木屑" },
  { no: 3, name: "鋼地層" },
  { no: 4, name: "廃プラスチック状①" },
  { no: 5, name: "廃プラスチック状②" },
  { no: 6, name: "汚泥②" },
  { no: 7, name: "廃油" },
  { no: 8, name: "廃油（油缶）" },
  { no: 9, name: "廃油（グリス）" },
  { no: 10, name: "廃油（エレメント）" },
  { no: 11, name: "廃油（ウィルス）" },
  { no: 12, name: "廃油（ウエス）" },
];

export const keijo_kigo = [
  { no: 1, name: "固形状" },
  { no: 2, name: "液状" },
  { no: 3, name: "液状固（共通）" },
  { no: 4, name: "細固形" },
  { no: 5, name: "小缶入り" },
  { no: 6, name: "固形" },
  { no: 7, name: "ポリ袋入り" },
  { no: 8, name: "ビン入り" },
  { no: 9, name: "粉体" },
  { no: 10, name: "固形状（不定）" },
  { no: 11, name: "液状（不定）" },
];

export const nisugata_kigo = [
  { no: 26, name: "160L" },
  { no: 1, name: "kg" },
  { no: 2, name: "m3" },
  { no: 3, name: "DM" },
  { no: 4, name: "100L" },
  { no: 160, name: "50L" },
  { no: 7, name: "20L" },
  { no: 8, name: "18L" },
  { no: 110, name: "10L" },
  { no: 105, name: "5L" },
  { no: 100, name: "1L" },
];

export const ukeireBit_kigo = [
  { kigo: "a", name: "廃液タンク" },
  { kigo: "b", name: "油缶ビット" },
  { kigo: "c", name: "汚泥ビット" },
  { kigo: "d", name: "溶剤ビット①" },
  { kigo: "e", name: "廃油ビット" },
  { kigo: "f", name: "雑缶ビット" },
  { kigo: "g", name: "生廃油→廃油" },
  { kigo: "h", name: "廃医療廃棄" },
  { kigo: "i", name: "委託" },
  { kigo: "j", name: "フロン" },
  { kigo: "k", name: "前処理種→雑汚" },
  { kigo: "m", name: "試薬扱い(小分け→医廃)" },
];
