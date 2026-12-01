/* =========================================================
   practice.js : 練習用の共通機能
   ・乱数のヘルパー（並び順・待ち時間・出題などをランダムに決める）
   ・判定表示の共通化（data-result="ok" / "ng"）

   使い方：<head> 内で読み込みます（ページのスクリプトより前）。
     <script src="assets/practice.js"></script>
   ========================================================= */
(function (global) {
  "use strict";

  const rnd = Math.random;

  const Practice = {
    /** 0以上1未満の乱数 */
    random: rnd,
    /** min以上max以下の整数 */
    int(min, max) {
      return min + Math.floor(rnd() * (max - min + 1));
    },
    /** 配列から1つ選ぶ */
    pick(arr) {
      return arr[Math.floor(rnd() * arr.length)];
    },
    /** 配列をシャッフルした新しい配列を返す */
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    /** 配列から重複なしで n 個選ぶ */
    sample(arr, n) {
      return Practice.shuffle(arr).slice(0, n);
    },
    /** 確率 p で true */
    chance(p) {
      return rnd() < p;
    },
    /** ランダムな英小文字＋数字の文字列（先頭は英字） */
    randomToken(len) {
      const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
      let s = Practice.pick("abcdefghijklmnopqrstuvwxyz".split(""));
      while (s.length < len) s += chars[Math.floor(rnd() * chars.length)];
      return s;
    },
    /**
     * 判定を表示する
     *   Practice.judge(el, true)              → 「正解！」 data-result="ok"
     *   Practice.judge(el, false, "不正解…")  → data-result="ng"
     *   Practice.judge(el, null)              → クリア
     */
    judge(el, ok, text) {
      if (typeof el === "string") el = document.getElementById(el);
      if (!el) return;
      if (ok === null || ok === undefined) {
        el.textContent = text || "";
        el.removeAttribute("data-result");
        return;
      }
      el.textContent = text || (ok ? "正解！" : "不正解");
      el.setAttribute("data-result", ok ? "ok" : "ng");
    },
  };

  global.Practice = Practice;
})(window);
