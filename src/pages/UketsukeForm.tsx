import { useState } from "react";
import {
  mockRecords,
  summaryRecords,
  moegara,
  shurui_kigo,
  keijo_kigo,
  nisugata_kigo,
  ukeireBit_kigo,
  type UketsukeRecord,
} from "../data/mockData";

export default function UketsukeForm() {
  const [selectedSummaryIdx, setSelectedSummaryIdx] = useState(0);
  const [selectedRecordId, setSelectedRecordId] = useState<number | null>(1);
  const [moegaraText, setMoegaraText] = useState("");
  const [selectedMoegara, setSelectedMoegara] = useState<string[]>([]);
  const [extractDate, setExtractDate] = useState("2026/02/19");
  const [visitor, setVisitor] = useState("");
  const [kakutei, setKakutei] = useState(false);

  const records: UketsukeRecord[] = mockRecords;

  const handleTodayClick = () => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, "0");
    const d = String(today.getDate()).padStart(2, "0");
    setExtractDate(`${y}/${m}/${d}`);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-200" style={{ minWidth: 1400 }}>
      {/* ヘッダー */}
      <div className="flex items-center justify-between px-3 py-1" style={{ backgroundColor: "#003087", minHeight: 36 }}>
        <h1 className="text-white font-bold text-xl tracking-wide">受付入力</h1>
        <button className="bg-gray-300 border border-gray-500 text-black text-xs px-2 py-0.5 hover:bg-gray-400">
          ▶
        </button>
      </div>

      {/* 上部エリア */}
      <div className="flex gap-2 p-2 bg-gray-200 border-b border-gray-400">

        {/* 左：受付一覧リスト */}
        <div className="flex-none" style={{ width: 220 }}>
          <div className="border border-gray-500 bg-white overflow-hidden" style={{ height: 160 }}>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="text-left px-1 py-0.5 border-b border-gray-400" style={{ backgroundColor: "#003087", color: "white", width: 80 }}>受入日</th>
                  <th className="text-left px-1 py-0.5 border-b border-gray-400" style={{ backgroundColor: "#003087", color: "white" }}>受付先</th>
                  <th className="text-right px-1 py-0.5 border-b border-gray-400" style={{ backgroundColor: "#003087", color: "white", width: 36 }}>合計 数</th>
                </tr>
              </thead>
              <tbody>
                {summaryRecords.map((r, i) => (
                  <tr
                    key={i}
                    className="cursor-pointer"
                    style={{ backgroundColor: i === selectedSummaryIdx ? "#bdd7ee" : i % 2 === 0 ? "#dce6f1" : "#fff" }}
                    onClick={() => setSelectedSummaryIdx(i)}
                  >
                    <td className="px-1 py-0 border-b border-gray-200">{r.ukeireBi}</td>
                    <td className="px-1 py-0 border-b border-gray-200">{r.ukeireSaki}</td>
                    <td className="px-1 py-0 border-b border-gray-200 text-right">{r.goukeiSu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-xs mt-0.5 text-gray-600">レコード: 1 / 12</div>
          <div className="flex gap-2 mt-1">
            <button className="bg-gray-300 border border-gray-500 text-xs px-3 py-0.5 hover:bg-gray-400">曜日予約</button>
            <button className="bg-gray-300 border border-gray-500 text-xs px-3 py-0.5 hover:bg-gray-400">並べ替え</button>
          </div>
        </div>

        {/* 中央：もえがら */}
        <div className="flex-none" style={{ width: 280 }}>
          <div className="flex gap-2">
            <div className="flex-none" style={{ width: 130 }}>
              <div className="text-xs font-bold mb-0.5">もえがら</div>
              <input
                type="text"
                value={moegaraText}
                onChange={(e) => setMoegaraText(e.target.value)}
                className="border border-gray-500 w-full text-xs px-1 py-0.5"
                style={{ height: 22 }}
              />
              <div className="mt-2 text-xs font-bold mb-0.5">再生油</div>
              <input
                type="text"
                className="border border-gray-500 w-full text-xs px-1 py-0.5"
                style={{ height: 22 }}
              />
              <textarea className="border border-gray-500 w-full text-xs px-1 py-0.5 mt-1" rows={2} style={{ resize: "none" }} />
            </div>
            <div className="flex-none" style={{ width: 130 }}>
              <div className="text-xs font-bold mb-0.5">もえがら選択</div>
              <select
                multiple
                size={6}
                className="border border-gray-500 w-full text-xs"
                style={{ height: 100 }}
                value={selectedMoegara}
                onChange={(e) => {
                  const vals = Array.from(e.target.selectedOptions).map((o) => o.value);
                  setSelectedMoegara(vals);
                }}
              >
                {moegara.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <button className="mt-1 bg-gray-300 border border-gray-500 text-xs px-2 py-0.5 w-full hover:bg-gray-400">
                もえがら入力
              </button>
            </div>
          </div>
        </div>

        {/* 右：抽出日付・訪問者・確定 */}
        <div className="flex-none" style={{ width: 220 }}>
          <div className="border border-gray-400 bg-gray-100 p-1 inline-block text-xs mb-1">
            <div className="font-bold mb-0.5">抽出 日付指定</div>
            <div className="flex items-center gap-1 mb-1">
              <input
                type="text"
                value={extractDate}
                onChange={(e) => setExtractDate(e.target.value)}
                className="border border-gray-500 text-xs px-1 py-0.5"
                style={{ width: 80 }}
              />
              <button
                onClick={handleTodayClick}
                className="bg-gray-300 border border-gray-500 text-xs px-2 py-0.5 hover:bg-gray-400"
              >
                今日
              </button>
            </div>
            <div className="flex gap-1">
              <button className="bg-gray-300 border border-gray-500 text-xs px-3 py-0.5 hover:bg-gray-400">抽出</button>
              <button className="bg-gray-300 border border-gray-500 text-xs px-3 py-0.5 hover:bg-gray-400">リセット</button>
            </div>
          </div>
          <div className="mt-1">
            <div className="text-xs mb-0.5">訪問者</div>
            <input
              type="text"
              value={visitor}
              onChange={(e) => setVisitor(e.target.value)}
              className="border border-gray-500 text-xs px-1 py-0.5 w-full"
              style={{ height: 22 }}
            />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="checkbox"
              id="kakutei"
              checked={kakutei}
              onChange={(e) => setKakutei(e.target.checked)}
            />
            <label htmlFor="kakutei" className="text-xs">確定</label>
          </div>
        </div>
      </div>

      {/* メインデータグリッド */}
      <div className="flex-1 overflow-auto p-1 bg-gray-100" style={{ minHeight: 0 }}>
        <div className="overflow-x-auto overflow-y-auto border border-gray-400 bg-white" style={{ maxHeight: 220 }}>
          <table className="grid-table border-collapse text-xs" style={{ width: "max-content" }}>
            <thead>
              <tr>
                <th style={{ width: 80 }}>受入日</th>
                <th style={{ width: 28 }}>曜日</th>
                <th style={{ width: 80 }}>受入先</th>
                <th style={{ width: 50 }}>請求コード</th>
                <th style={{ width: 110 }}>請求先</th>
                <th style={{ width: 50 }}>運搬コード</th>
                <th style={{ width: 110 }}>運搬</th>
                <th style={{ width: 65 }}>取引先コード</th>
                <th style={{ width: 100 }}>排出事業所</th>
                <th style={{ width: 80 }}>総重</th>
                <th style={{ width: 60 }}>種類</th>
                <th style={{ width: 60 }}>荷姿</th>
                <th style={{ width: 44 }}>数量</th>
                <th style={{ width: 28 }}>単位</th>
                <th style={{ width: 36 }}>***</th>
                <th style={{ width: 28 }}>種類</th>
                <th style={{ width: 50 }}>荷姿</th>
                <th style={{ width: 120 }}>受入ビット記号</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr
                  key={r.id}
                  className={`cursor-pointer ${r.id === selectedRecordId ? "selected" : ""}`}
                  onClick={() => setSelectedRecordId(r.id)}
                >
                  <td>{r.ukeireBi}</td>
                  <td className="text-center">{r.youbi}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.ukeireSaki}>
                      <option>{r.ukeireSaki}</option>
                    </select>
                  </td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.seikyuCode}>
                      <option>{r.seikyuCode}</option>
                    </select>
                  </td>
                  <td>{r.seikyuSaki}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.hanpanCode}>
                      <option>{r.hanpanCode}</option>
                    </select>
                  </td>
                  <td>{r.hanpan}</td>
                  <td>{r.torihikiCode}</td>
                  <td>{r.haishutsJigyosho}</td>
                  <td>{r.soJu}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.shurui}>
                      <option>{r.shurui}</option>
                    </select>
                  </td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.nishisugata}>
                      <option>{r.nishisugata || "ローリー"}</option>
                    </select>
                  </td>
                  <td className="text-right">{r.suryo}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.tani}>
                      <option>{r.tani}</option>
                    </select>
                  </td>
                  <td>{r.star}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.shurui2}>
                      <option>{r.shurui2}</option>
                    </select>
                  </td>
                  <td>{r.nishisugata2}</td>
                  <td>
                    <select className="border-0 bg-transparent text-xs w-full" defaultValue={r.ukeireBitKigo}>
                      <option>{r.ukeireBitKigo}</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs mt-0.5 text-gray-600 flex gap-4">
          <span>レコード: 10 / 63</span>
          <button className="bg-gray-300 border border-gray-400 px-2 py-0.5 text-xs hover:bg-gray-400">フィルター解し</button>
          <input type="text" placeholder="検索" className="border border-gray-400 text-xs px-1 py-0.5" style={{ width: 80 }} />
        </div>
      </div>

      {/* 下部：参照テーブル */}
      <div className="flex gap-2 p-2 border-t border-gray-400 bg-gray-200 overflow-x-auto">

        {/* 種類記号 */}
        <div className="flex-none">
          <div className="text-xs font-bold bg-gray-300 px-1 py-0.5 border border-gray-500 mb-0">種類記号</div>
          <div className="border border-gray-500 bg-white overflow-y-auto" style={{ height: 120, width: 110 }}>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {shurui_kigo.map((k) => (
                  <tr key={k.no} className="hover:bg-blue-50">
                    <td className="border border-gray-300 px-1 py-0 text-right" style={{ width: 22 }}>{k.no}</td>
                    <td className="border border-gray-300 px-1 py-0">{k.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 形状記号 */}
        <div className="flex-none">
          <div className="text-xs font-bold bg-gray-300 px-1 py-0.5 border border-gray-500 mb-0">形状記号</div>
          <div className="border border-gray-500 bg-white overflow-y-auto" style={{ height: 120, width: 130 }}>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {keijo_kigo.map((k) => (
                  <tr key={k.no} className="hover:bg-blue-50">
                    <td className="border border-gray-300 px-1 py-0 text-right" style={{ width: 22 }}>{k.no}</td>
                    <td className="border border-gray-300 px-1 py-0">{k.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 商姿記号 */}
        <div className="flex-none">
          <div className="text-xs font-bold bg-gray-300 px-1 py-0.5 border border-gray-500 mb-0">商姿記号</div>
          <div className="border border-gray-500 bg-white overflow-y-auto" style={{ height: 120, width: 90 }}>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {nisugata_kigo.map((k, i) => (
                  <tr key={i} className="hover:bg-blue-50">
                    <td className="border border-gray-300 px-1 py-0 text-right" style={{ width: 30 }}>{k.no}</td>
                    <td className="border border-gray-300 px-1 py-0">{k.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 受入ビット記号 */}
        <div className="flex-none">
          <div className="text-xs font-bold bg-gray-300 px-1 py-0.5 border border-gray-500 mb-0">受入ビット記号</div>
          <div className="border border-gray-500 bg-white overflow-y-auto" style={{ height: 120, width: 200 }}>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {ukeireBit_kigo.map((k) => (
                  <tr key={k.kigo} className="hover:bg-blue-50">
                    <td className="border border-gray-300 px-1 py-0 text-center" style={{ width: 20 }}>{k.kigo}</td>
                    <td className="border border-gray-300 px-1 py-0">{k.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
