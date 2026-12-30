/**
 * Quiz_Claude_Certifications - app.js
 * （web/js/app.js をベースに、教科書閲覧モードを追加したもの）
 *
 * 画面構成:
 *   #screen-home     ホーム（試験・モード選択）
 *   #screen-quiz     クイズ（出題）
 *   #screen-answer   解説（正誤・解説）
 *   #screen-result   結果（スコア）
 *   #screen-stats    統計
 *   #screen-search   検索
 *   #screen-textbook 教科書（目次・本文・知識確認問題）
 *
 * データ:
 *   window.QUIZ_DATA[examId]     問題集（tools_for_claude/claude_html_to_js.py が生成）
 *   window.TEXTBOOK_DATA[bookId] 教科書（tools_for_claude/textbook_to_js.py が生成）
 *     { title, toc: [{id, text, level}], html, checks: {checkId: {question, choices:[{key, html}], correct, explanation}} }
 *     本文の <div class="kc" data-kc="checkId"> に確認問題を描画する。確認問題の結果は統計に記録しない。
 *
 * LocalStorage:
 *   quiz_wrong_{examId}   : number[]   誤答問題IDリスト
 *   quiz_history_{examId} : HistoryData 統計データ
 *   quiz_qhist_{examId}   : {[qid]: boolean[]} 問題ごとの直近履歴（最大5件）
 */

"use strict";

// ---------------------------------------------------------------------------
// 型定義コメント（JSDoc）
// ---------------------------------------------------------------------------
/**
 * @typedef {{ key: string, text: string }} Choice
 * @typedef {{
 *   id: number, title: string, question: string,
 *   type: "single"|"multiple", correct_count: number,
 *   correct: string[], choices: Choice[], explanation: string
 * }} Question
 * @typedef {{
 *   exam_id: string, exam_name: string, questions: Question[]
 * }} ExamData
 * @typedef {{
 *   total: number, correct: number,
 *   recent: Array<{id: number, correct: boolean, ts: number}>
 * }} HistoryData
 */

// ---------------------------------------------------------------------------
// 定数
// ---------------------------------------------------------------------------
const MAX_RECENT = 100;
const MAX_QHIST = 5;

// ---------------------------------------------------------------------------
// セッション状態
// ---------------------------------------------------------------------------
let currentExamId = "";
let currentQuestions = [];   // 出題順に並べた Question[]
let currentIndex = 0;
let sessionCorrect = 0;
let sessionTotal = 0;

// 検索モード状態
let searchMode = false;
let searchKeyword = "";
let searchResults = [];   // { examId, examName, question }[]

// ---------------------------------------------------------------------------
// ユーティリティ
// ---------------------------------------------------------------------------

/** @param {string} id */
function $(id) { return document.getElementById(id); }

/** @param {string} text @returns {string} */
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Markdown風テキストをHTML文字列に変換する。
 * セキュリティ: escapeHtml を先に適用してから変換する。
 * 対応: **bold** → <strong>bold</strong>、行頭の "- " → "・ "
 * @param {string} text
 * @returns {string}
 */
function renderMarkdown(text) {
  let html = escapeHtml(text);
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^- /gm, '');
  return html;
}

/** 配列をシャッフルして新しい配列を返す */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------------------
// LocalStorage ヘルパー
// ---------------------------------------------------------------------------

/** @param {string} examId @returns {number[]} */
function loadWrong(examId) {
  try {
    return JSON.parse(localStorage.getItem(`quiz_wrong_${examId}`) || "[]");
  } catch { return []; }
}

/** @param {string} examId @param {number[]} ids */
function saveWrong(examId, ids) {
  localStorage.setItem(`quiz_wrong_${examId}`, JSON.stringify([...new Set(ids)]));
}

/** @param {string} examId @returns {HistoryData} */
function loadHistory(examId) {
  try {
    return JSON.parse(localStorage.getItem(`quiz_history_${examId}`) || "null") ||
      { total: 0, correct: 0, recent: [] };
  } catch { return { total: 0, correct: 0, recent: [] }; }
}

/** @param {string} examId @param {HistoryData} hist */
function saveHistory(examId, hist) {
  localStorage.setItem(`quiz_history_${examId}`, JSON.stringify(hist));
}

/** @param {string} examId @returns {Object<string, boolean[]>} */
function loadQuestionHistory(examId) {
  try {
    return JSON.parse(localStorage.getItem(`quiz_qhist_${examId}`) || "{}");
  } catch { return {}; }
}

/** @param {string} examId @param {Object<string, boolean[]>} qhist */
function saveQuestionHistory(examId, qhist) {
  localStorage.setItem(`quiz_qhist_${examId}`, JSON.stringify(qhist));
}

/** @param {string} examId @param {number} qid @param {boolean} isCorrect */
function recordAnswer(examId, qid, isCorrect) {
  // 問題ごとの直近履歴を先に更新（誤答リスト判定に使うため）
  const qhist = loadQuestionHistory(examId);
  const arr = qhist[String(qid)] || [];
  arr.push(isCorrect);
  if (arr.length > MAX_QHIST) arr.shift();
  qhist[String(qid)] = arr;
  saveQuestionHistory(examId, qhist);

  // 誤答リスト更新
  // 正解しても直近履歴に × が残っている限り誤答リストに残す
  const wrong = loadWrong(examId);
  if (!isCorrect) {
    if (!wrong.includes(qid)) wrong.push(qid);
  } else {
    if (!arr.includes(false)) {
      const idx = wrong.indexOf(qid);
      if (idx >= 0) wrong.splice(idx, 1);
    }
  }
  saveWrong(examId, wrong);

  // 統計更新
  const hist = loadHistory(examId);
  hist.total += 1;
  if (isCorrect) hist.correct += 1;
  hist.recent.push({ id: qid, correct: isCorrect, ts: Date.now() });
  if (hist.recent.length > MAX_RECENT) hist.recent.shift();
  saveHistory(examId, hist);

  // サイドバーの正答率をリアルタイム更新
  updateSidebarRate(examId);
}

/** 全試験の統計・誤答データをクリアする */
function resetAllStats() {
  const exams = Object.keys(window.QUIZ_DATA || {});
  exams.forEach(id => {
    localStorage.removeItem(`quiz_wrong_${id}`);
    localStorage.removeItem(`quiz_history_${id}`);
    localStorage.removeItem(`quiz_qhist_${id}`);
  });
  // サイドバーの正答率を全試験分更新
  exams.forEach(id => updateSidebarRate(id));
}

// ---------------------------------------------------------------------------
// 画面遷移
// ---------------------------------------------------------------------------

/** @param {string} screenId */
function navigateTo(screenId) {
  setMenuOpen(false);
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(screenId);
  if (el) {
    el.classList.add("active");
    window.scrollTo(0, 0);
  }
}

/**
 * スマホ表示でのメニュー（サイドバー）の開閉。PC表示では CSS 側で無視される。
 * @param {boolean} open
 */
function setMenuOpen(open) {
  document.body.classList.toggle("menu-open", open);
  const btn = $("btn-menu");
  if (btn) {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  }
}

// ---------------------------------------------------------------------------
// サイドバー
// ---------------------------------------------------------------------------

/** 直近100問の正答率テキストを生成 */
function calcRecentRateText(examId) {
  const hist = loadHistory(examId);
  const recent = hist.recent;
  if (recent.length === 0) return "直近100問: -";
  const correct = recent.filter(r => r.correct).length;
  return `直近100問: ${Math.round((correct / recent.length) * 100)}%`;
}

/** サイドバーを初期描画する（init時に1回だけ呼ぶ） */
function renderSidebar() {
  const data = window.QUIZ_DATA || {};
  const examIds = Object.keys(data);
  const list = $("exam-list");
  list.innerHTML = "";

  if (examIds.length === 0) {
    list.innerHTML = '<p class="text-muted">問題データが読み込めませんでした。<br>web/data/*.js を確認してください。</p>';
    return;
  }

  examIds.forEach(examId => {
    const exam = data[examId];
    const div = document.createElement("div");
    div.className = "exam-item";
    div.dataset.exam = examId;
    div.innerHTML = `
      <div class="exam-item-name">${escapeHtml(exam.exam_name)}</div>
      <div class="exam-item-rate" id="sidebar-rate-${examId}">${calcRecentRateText(examId)}</div>
      <button class="btn-stats-small" data-exam="${examId}" data-action="stats">統計</button>
    `;
    list.appendChild(div);
  });

  list.addEventListener("click", (e) => {
    const statsBtn = e.target.closest("[data-action='stats']");
    if (statsBtn) {
      showStats(statsBtn.dataset.exam);
      return;
    }
    const item = e.target.closest(".exam-item");
    if (item) selectExam(item.dataset.exam);
  });
}

/** 指定試験の正答率表示だけを更新する（回答のたびに呼ばれる） */
function updateSidebarRate(examId) {
  const el = $(`sidebar-rate-${examId}`);
  if (el) el.textContent = calcRecentRateText(examId);
}

// ---------------------------------------------------------------------------
// ホーム画面
// ---------------------------------------------------------------------------

/** 試験を選択してホーム画面のモード選択パネルを更新する */
function selectExam(examId) {
  clearBookSelection();
  // サイドバーの選択状態を更新
  document.querySelectorAll(".exam-item").forEach(el =>
    el.classList.toggle("selected", el.dataset.exam === examId)
  );

  const exam = (window.QUIZ_DATA || {})[examId];
  if (!exam) return;

  const wrong = loadWrong(examId);
  const panel = $("home-panel");
  panel.innerHTML = `
    <div class="card">
      <h2>${escapeHtml(exam.exam_name)}</h2>
      <div class="exam-panel-meta">全 ${exam.questions.length} 問 ｜ 誤答記録: ${wrong.length} 問</div>
      <div class="mode-buttons">
        <button class="btn btn-primary"   data-mode="all">固定順</button>
        <button class="btn btn-outline"   data-mode="random">ランダム</button>
        <button class="btn btn-secondary" data-mode="wrong" ${wrong.length === 0 ? "disabled" : ""}>
          誤答のみ復習 (${wrong.length}問)
        </button>
      </div>
    </div>
  `;
  panel.onclick = (e) => {
    const btn = e.target.closest("[data-mode]");
    if (btn && !btn.disabled) startQuiz(examId, btn.dataset.mode);
  };

  navigateTo("screen-home");
}

/** ホーム画面に戻る（試験選択をリセット） */
function showHome() {
  clearBookSelection();
  document.querySelectorAll(".exam-item").forEach(el => el.classList.remove("selected"));
  const panel = $("home-panel");
  panel.innerHTML = '<div class="home-deco">Q</div>' +
    '<button class="btn btn-primary home-menu-btn" data-open-menu>☰ 問題集・教科書を選ぶ</button>';
  panel.onclick = null;
  navigateTo("screen-home");
}

// ---------------------------------------------------------------------------
// クイズ開始
// ---------------------------------------------------------------------------

/** @param {string} examId @param {"all"|"random"|"wrong"} mode */
function startQuiz(examId, mode) {
  const exam = (window.QUIZ_DATA || {})[examId];
  if (!exam) return;

  currentExamId = examId;
  sessionCorrect = 0;
  sessionTotal = 0;

  let questions = [...exam.questions];

  if (mode === "random") {
    questions = shuffle(questions);
  } else if (mode === "wrong") {
    const wrongIds = loadWrong(examId);
    questions = questions.filter(q => wrongIds.includes(q.id));
    if (questions.length === 0) {
      alert("誤答記録がありません。");
      return;
    }
  }

  currentQuestions = questions;
  currentIndex = 0;

  showQuestion(0);
  navigateTo("screen-quiz");
}

/**
 * 誤答リストから1問だけ選んでクイズを開始する
 * @param {string} examId
 * @param {number} qid
 */
function startSingleQuestion(examId, qid) {
  const exam = (window.QUIZ_DATA || {})[examId];
  if (!exam) return;
  const q = exam.questions.find(qq => qq.id === qid);
  if (!q) return;

  currentExamId = examId;
  sessionCorrect = 0;
  sessionTotal = 0;
  currentQuestions = [q];
  currentIndex = 0;

  showQuestion(0);
  navigateTo("screen-quiz");
}

// ---------------------------------------------------------------------------
// 出題画面
// ---------------------------------------------------------------------------

/** @param {number} index */
function showQuestion(index) {
  const q = currentQuestions[index];
  const total = currentQuestions.length;

  // 進捗
  $("progress-text").textContent = `${index + 1} / ${total}問`;
  const rate = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : "-";
  $("progress-rate").textContent = `正答率: ${rate}%`;
  $("progress-bar").style.width = `${((index) / total) * 100}%`;

  // 問題番号
  // Claude版はタイトル自体に元の問題番号（例: Q1.1）が入っているのでそのまま出す
  $("question-num").textContent = q.title;

  // 問題ごとの直近履歴バッジ
  const qhist = loadQuestionHistory(currentExamId);
  const history = qhist[String(q.id)] || [];
  $("question-history").innerHTML = history.map(h =>
    `<span class="qhist-mark ${h ? "qhist-correct" : "qhist-wrong"}">${h ? "✓" : "×"}</span>`
  ).join("");

  // 問題文（Markdownレンダリング）
  $("question-text").innerHTML = renderMarkdown(q.question);

  // 複数選択ヒント
  const hint = $("multiple-hint");
  if (q.type === "multiple") {
    hint.textContent = `${q.correct_count}つ選択してください`;
    hint.style.display = "block";
  } else {
    hint.style.display = "none";
  }

  // 選択肢
  const ul = $("choices");
  ul.innerHTML = "";
  q.choices.forEach(choice => {
    const li = document.createElement("li");
    const inputType = q.type === "multiple" ? "checkbox" : "radio";
    li.innerHTML = `
      <label class="choice-label">
        <input type="${inputType}" name="choice" value="${escapeHtml(choice.key)}">
        <span class="choice-key">${escapeHtml(choice.key)}.</span>
        <span class="choice-text">${escapeHtml(choice.text)}</span>
      </label>
    `;
    ul.appendChild(li);
  });

  $("btn-submit").disabled = false;
}

// ---------------------------------------------------------------------------
// 回答送信
// ---------------------------------------------------------------------------

function submitAnswer() {
  const q = currentQuestions[currentIndex];
  const inputs = document.querySelectorAll('input[name="choice"]:checked');
  const selected = Array.from(inputs).map(i => i.value).sort();

  if (selected.length === 0) {
    alert("選択肢を選んでください。");
    return;
  }
  if (q.type === "multiple" && selected.length !== q.correct_count) {
    alert(`${q.correct_count}つ選択してください。（現在${selected.length}つ）`);
    return;
  }

  const correctSorted = [...q.correct].sort();
  const isCorrect = JSON.stringify(selected) === JSON.stringify(correctSorted);

  sessionTotal += 1;
  if (isCorrect) sessionCorrect += 1;

  recordAnswer(currentExamId, q.id, isCorrect);

  showAnswer(q, selected, isCorrect);
}

// ---------------------------------------------------------------------------
// 解説画面
// ---------------------------------------------------------------------------

/** @param {Question} q @param {string[]} selected @param {boolean} isCorrect */
function showAnswer(q, selected, isCorrect) {
  // バナー
  const banner = $("result-banner");
  banner.className = `result-banner ${isCorrect ? "correct" : "incorrect"}`;
  banner.textContent = isCorrect ? "正解！" : "不正解";

  // 選択肢一覧
  const ul = $("answer-choices");
  ul.innerHTML = "";
  q.choices.forEach(choice => {
    const isCorrectChoice = q.correct.includes(choice.key);
    const isUserSelected = selected.includes(choice.key);
    const isUserWrong = isUserSelected && !isCorrectChoice;

    let cls = "answer-choice";
    let badge = "";
    if (isCorrectChoice) {
      cls += " is-correct";
      badge = `<span class="badge badge-correct">正解</span>`;
    }
    if (isUserWrong) {
      cls += " is-user-wrong";
      badge += `<span class="badge badge-wrong">あなたの回答</span>`;
    } else if (isUserSelected && isCorrectChoice) {
      badge += `<span class="badge badge-correct">あなたの回答</span>`;
    }

    const li = document.createElement("li");
    li.className = cls;
    li.innerHTML = `
      <span class="choice-key">${escapeHtml(choice.key)}.</span>
      <span class="choice-text">${escapeHtml(choice.text)}</span>
      ${badge}
    `;
    ul.appendChild(li);
  });

  // 解説（Markdownレンダリング）
  $("explanation-text").innerHTML = q.explanation ? renderMarkdown(q.explanation) : "（解説なし）";

  // 次へボタン
  const isLast = currentIndex >= currentQuestions.length - 1;
  $("btn-next").textContent = isLast ? "結果を見る" : "次の問題へ";

  // ボタン表示をクイズフロー用にリセット（検索プレビューとの共用解除）
  $("btn-next").style.display = "inline-block";
  $("btn-answer-top").style.display = "inline-block";
  $("btn-back-search").style.display = "none";
  searchMode = false;

  navigateTo("screen-answer");
}

// ---------------------------------------------------------------------------
// 次の問題 / 結果へ
// ---------------------------------------------------------------------------

function nextQuestion() {
  currentIndex += 1;
  if (currentIndex >= currentQuestions.length) {
    showResult();
  } else {
    showQuestion(currentIndex);
    navigateTo("screen-quiz");
  }
}

// ---------------------------------------------------------------------------
// 結果画面
// ---------------------------------------------------------------------------

function showResult() {
  const total = sessionTotal;
  const correct = sessionCorrect;
  const rate = total > 0 ? Math.round((correct / total) * 100) : 0;

  $("result-rate").textContent = `${rate}%`;
  $("result-detail").textContent = `${correct} / ${total} 問正解`;

  const wrongCount = loadWrong(currentExamId).length;
  const wrongBtn = $("btn-retry-wrong");
  wrongBtn.textContent = `誤答のみ復習 (${wrongCount}問)`;
  wrongBtn.disabled = wrongCount === 0;

  navigateTo("screen-result");
}

// ---------------------------------------------------------------------------
// 統計画面
// ---------------------------------------------------------------------------

/** @param {string} examId */
function showStats(examId) {
  currentExamId = examId;
  const exam = (window.QUIZ_DATA || {})[examId];
  const hist = loadHistory(examId);

  clearBookSelection();
  // サイドバーの選択状態を更新
  document.querySelectorAll(".exam-item").forEach(el =>
    el.classList.toggle("selected", el.dataset.exam === examId)
  );

  $("stats-exam-name").textContent = exam ? exam.exam_name : examId;

  // 全体統計
  const allRate = hist.total > 0 ? Math.round((hist.correct / hist.total) * 100) : 0;
  $("stat-all-rate").textContent = `${allRate}%`;
  $("stat-all-detail").textContent = `${hist.correct} / ${hist.total} 問`;

  // 直近100問統計
  const recent = hist.recent;
  const recentCorrect = recent.filter(r => r.correct).length;
  const recentRate = recent.length > 0 ? Math.round((recentCorrect / recent.length) * 100) : 0;
  $("stat-recent-rate").textContent = `${recentRate}%`;
  $("stat-recent-detail").textContent = `${recentCorrect} / ${recent.length} 問`;

  // 誤答数
  const wrong = loadWrong(examId);
  $("stat-wrong-count").textContent = `${wrong.length}問`;

  // 誤答リスト生成
  const wrongList = $("stats-wrong-list");
  wrongList.innerHTML = "";
  wrongList.style.display = "none";
  wrongList.onclick = null;
  $("stats-wrong-arrow").textContent = "▶";
  if (wrong.length > 0 && exam) {
    const allQhist = loadQuestionHistory(examId);
    wrong.forEach(qid => {
      const q = exam.questions.find(qq => qq.id === qid);
      if (!q) return;
      const history = allQhist[String(qid)] || [];
      const badgesHtml = history.map(h =>
        `<span class="qhist-mark ${h ? "qhist-correct" : "qhist-wrong"}">${h ? "✓" : "×"}</span>`
      ).join("");
      const div = document.createElement("div");
      div.className = "wrong-item";
      div.dataset.qid = String(qid);
      div.innerHTML = `<span class="wrong-qid">No.${q.id}</span><span class="wrong-item-title">${escapeHtml(q.title)}</span><span class="qhist-badges">${badgesHtml}</span><span class="wrong-item-hint">▶</span>`;
      wrongList.appendChild(div);
    });
    wrongList.onclick = (e) => {
      const item = e.target.closest(".wrong-item[data-qid]");
      if (!item) return;
      startSingleQuestion(examId, Number(item.dataset.qid));
    };
  }

  navigateTo("screen-stats");
}

// ---------------------------------------------------------------------------
// 検索モード
// ---------------------------------------------------------------------------

/** 検索画面へ遷移する */
function showSearchScreen() {
  clearBookSelection();
  document.querySelectorAll(".exam-item").forEach(el => el.classList.remove("selected"));
  $("search-keyword").value = searchKeyword;
  if (searchResults.length > 0) {
    renderSearchResults(searchResults);
  }
  navigateTo("screen-search");
}

/**
 * 全試験の問題文・解説文・タイトルをキーワード検索する
 * @param {string} keyword
 * @returns {{ examId: string, examName: string, question: Question }[]}
 */
function executeSearch(keyword) {
  if (!keyword.trim()) return [];
  const kw = keyword.trim().toLowerCase();
  const data = window.QUIZ_DATA || {};
  const results = [];
  Object.keys(data).forEach(examId => {
    const exam = data[examId];
    exam.questions.forEach(q => {
      const haystack = [q.question, q.explanation || "", q.title].join(" ").toLowerCase();
      if (haystack.includes(kw)) {
        results.push({ examId, examName: exam.exam_name, question: q });
      }
    });
  });
  return results;
}

/**
 * 検索結果をリスト描画する
 * @param {{ examId: string, examName: string, question: Question }[]} results
 */
function renderSearchResults(results) {
  const countEl = $("search-result-count");
  const listEl = $("search-result-list");

  if (results.length === 0) {
    countEl.textContent = "一致する問題が見つかりませんでした。";
    listEl.style.display = "none";
    listEl.innerHTML = "";
    return;
  }

  countEl.textContent = `${results.length} 件見つかりました`;
  listEl.style.display = "block";
  listEl.innerHTML = "";

  results.forEach((r, index) => {
    const div = document.createElement("div");
    div.className = "wrong-item";
    div.dataset.index = String(index);
    div.innerHTML = `<span class="search-exam-name">[${escapeHtml(r.examName)}]</span><span class="wrong-qid">No.${r.question.id}</span><span class="wrong-item-title">${escapeHtml(r.question.title)}</span><span class="wrong-item-hint">▶</span>`;
    listEl.appendChild(div);
  });

  listEl.onclick = (e) => {
    const item = e.target.closest(".wrong-item[data-index]");
    if (!item) return;
    showSearchAnswer(results[Number(item.dataset.index)]);
  };
}

/**
 * 検索結果からの解説プレビューを表示する（クイズ未回答で解説画面を直接表示）
 * @param {{ examId: string, examName: string, question: Question }} result
 */
function showSearchAnswer(result) {
  searchMode = true;
  const q = result.question;

  // バナー: 試験名＋問題タイトル
  const banner = $("result-banner");
  banner.className = "result-banner preview";
  banner.innerHTML = `[${escapeHtml(result.examName)}] ${escapeHtml(q.title)}`;

  // 選択肢: 正解のみハイライト（ユーザー回答バッジなし）
  const ul = $("answer-choices");
  ul.innerHTML = "";
  q.choices.forEach(choice => {
    const isCorrectChoice = q.correct.includes(choice.key);
    const li = document.createElement("li");
    li.className = `answer-choice${isCorrectChoice ? " is-correct" : ""}`;
    li.innerHTML = `
      <span class="choice-key">${escapeHtml(choice.key)}.</span>
      <span class="choice-text">${escapeHtml(choice.text)}</span>
      ${isCorrectChoice ? '<span class="badge badge-correct">正解</span>' : ""}
    `;
    ul.appendChild(li);
  });

  // 解説
  $("explanation-text").innerHTML = q.explanation ? renderMarkdown(q.explanation) : "（解説なし）";

  // ボタン表示: 検索プレビューモード
  $("btn-next").style.display = "none";
  $("btn-answer-top").style.display = "none";
  $("btn-back-search").style.display = "inline-block";

  navigateTo("screen-answer");
}

/** 検索結果画面へ戻る */
function backToSearchResults() {
  searchMode = false;
  navigateTo("screen-search");
}

// ---------------------------------------------------------------------------
// 教科書モード
// ---------------------------------------------------------------------------

let currentBook = null;   // 表示中の教科書データ

/** サイドバーの教科書の選択状態を外す */
function clearBookSelection() {
  document.querySelectorAll(".book-item").forEach(el => el.classList.remove("selected"));
}

/** サイドバーに教科書一覧を描画する（init時に1回だけ呼ぶ） */
function renderTextbookList() {
  const data = window.TEXTBOOK_DATA || {};
  const list = $("book-list");
  list.innerHTML = "";
  const bookIds = Object.keys(data);
  if (bookIds.length === 0) {
    list.innerHTML = '<p class="text-muted">教科書データがありません。</p>';
    return;
  }
  bookIds.forEach(bookId => {
    const book = data[bookId];
    const div = document.createElement("div");
    div.className = "book-item";
    div.dataset.book = bookId;
    div.innerHTML = `
      <div class="exam-item-name">${escapeHtml(book.title)}</div>
      <div class="exam-item-rate">目次 ${book.toc.filter(t => t.level === 2).length} 章 ｜ 確認問題 ${Object.keys(book.checks).length} 問</div>
    `;
    list.appendChild(div);
  });
  list.addEventListener("click", (e) => {
    const item = e.target.closest(".book-item");
    if (item) showTextbook(item.dataset.book);
  });
}

/** 教科書を表示する */
function showTextbook(bookId) {
  const book = (window.TEXTBOOK_DATA || {})[bookId];
  if (!book) return;
  currentBook = book;

  document.querySelectorAll(".exam-item").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll(".book-item").forEach(el =>
    el.classList.toggle("selected", el.dataset.book === bookId)
  );

  $("tb-title").textContent = book.title;
  $("tb-toc").innerHTML = book.toc.map(t =>
    `<a href="#" class="tb-toc-l${t.level}" data-target="${t.id}">${escapeHtml(t.text)}</a>`
  ).join("");

  // 本文は変換スクリプトが無害化済みのHTML
  const content = $("tb-content");
  content.innerHTML = book.html;
  content.querySelectorAll(".kc").forEach((el, i) => renderCheck(el, i + 1));

  navigateTo("screen-textbook");
}

/**
 * 知識確認問題を1問描画する（未回答の状態）
 * @param {HTMLElement} el  <div class="kc" data-kc="...">
 * @param {number} num      教科書内の通し番号
 */
function renderCheck(el, num) {
  const check = currentBook.checks[el.dataset.kc];
  if (!check) {
    el.innerHTML = "";
    return;
  }
  el.dataset.num = String(num);
  const multi = check.correct.length > 1;
  const inputType = multi ? "checkbox" : "radio";
  const name = `kc-${el.dataset.kc}`;
  el.innerHTML = `
    <div class="kc-head">確認問題 ${num}</div>
    <div class="kc-question">${check.question}</div>
    ${multi ? `<div class="multiple-hint">${check.correct.length}つ選択してください</div>` : ""}
    <ul class="choices kc-choices">
      ${check.choices.map(c => `
        <li><label class="choice-label kc-choice" data-key="${escapeHtml(c.key)}">
          <input type="${inputType}" name="${name}" value="${escapeHtml(c.key)}">
          <span class="choice-key">${escapeHtml(c.key)}.</span>
          <span class="choice-text">${c.html}</span>
        </label></li>`).join("")}
    </ul>
    <div class="kc-actions">
      <button class="btn btn-primary" data-kc-action="submit">答え合わせ</button>
    </div>
    <div class="kc-result"></div>
  `;
}

/** 知識確認問題の答え合わせをして、正誤・正解・解説を表示する */
function submitCheck(el) {
  const check = currentBook.checks[el.dataset.kc];
  const selected = Array.from(el.querySelectorAll("input:checked")).map(i => i.value).sort();
  if (selected.length === 0) {
    alert("選択肢を選んでください。");
    return;
  }
  if (selected.length !== check.correct.length) {
    alert(`${check.correct.length}つ選択してください。（現在${selected.length}つ）`);
    return;
  }
  const isCorrect = JSON.stringify(selected) === JSON.stringify([...check.correct].sort());

  el.querySelectorAll(".kc-choice").forEach(label => {
    const key = label.dataset.key;
    label.querySelector("input").disabled = true;
    label.classList.add("is-answered");
    if (check.correct.includes(key)) label.classList.add("is-correct");
    else if (selected.includes(key)) label.classList.add("is-user-wrong");
  });

  el.querySelector(".kc-actions").innerHTML =
    '<button class="btn btn-outline" data-kc-action="reset">もう一度解く</button>';
  el.querySelector(".kc-result").innerHTML = `
    <div class="result-banner ${isCorrect ? "correct" : "incorrect"}">${isCorrect ? "正解！" : "不正解"}　正解: ${check.correct.join(", ")}</div>
    <div class="kc-explanation">${check.explanation}</div>
  `;
}

// ---------------------------------------------------------------------------
// 初期化
// ---------------------------------------------------------------------------

function init() {
  // サイドバー初期描画
  renderSidebar();
  renderTextbookList();

  // スマホ用メニューの開閉（☰・背景タップ・Esc・ホームの案内ボタン）
  $("btn-menu").addEventListener("click", () =>
    setMenuOpen(!document.body.classList.contains("menu-open"))
  );
  $("sidebar-overlay").addEventListener("click", () => setMenuOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-menu]")) setMenuOpen(true);
  });

  // 教科書：目次ジャンプ
  $("tb-toc").addEventListener("click", (e) => {
    const link = e.target.closest("a[data-target]");
    if (!link) return;
    e.preventDefault();
    const target = document.getElementById(link.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // 教科書：知識確認問題の答え合わせ・やり直し
  $("tb-content").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-kc-action]");
    if (!btn) return;
    const el = btn.closest(".kc");
    if (btn.dataset.kcAction === "submit") submitCheck(el);
    else renderCheck(el, Number(el.dataset.num));
  });

  // 教科書：先頭へ戻る
  $("btn-tb-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 回答ボタン
  $("btn-submit").addEventListener("click", submitAnswer);

  // 次の問題ボタン
  $("btn-next").addEventListener("click", nextQuestion);

  // もう一度（全問）
  $("btn-retry-all").addEventListener("click", () => {
    startQuiz(currentExamId, "all");
  });

  // 誤答のみ復習
  $("btn-retry-wrong").addEventListener("click", () => {
    startQuiz(currentExamId, "wrong");
  });

  // 結果画面「トップへ戻る」
  $("btn-result-top").addEventListener("click", () => {
    selectExam(currentExamId);
  });

  // クイズ「トップへ戻る」
  $("btn-quiz-top").addEventListener("click", () => {
    if (confirm("クイズを中断してトップへ戻りますか？")) selectExam(currentExamId);
  });

  // 解説「トップへ戻る」
  $("btn-answer-top").addEventListener("click", () => {
    if (confirm("クイズを中断してトップへ戻りますか？")) selectExam(currentExamId);
  });

  // 統計リセット
  $("btn-stats-reset").addEventListener("click", () => {
    if (confirm("全試験の統計データと誤答記録をリセットしますか？この操作は取り消せません。")) {
      resetAllStats();
      showStats(currentExamId);
    }
  });

  // 統計「トップへ戻る」
  $("btn-stats-top").addEventListener("click", () => {
    selectExam(currentExamId);
  });

  // 検索モードボタン
  $("btn-search-mode").addEventListener("click", showSearchScreen);

  // 検索実行
  const doSearch = () => {
    searchKeyword = $("search-keyword").value;
    searchResults = executeSearch(searchKeyword);
    renderSearchResults(searchResults);
  };
  $("btn-search-exec").addEventListener("click", doSearch);
  $("search-keyword").addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });

  // 検索結果に戻る
  $("btn-back-search").addEventListener("click", backToSearchResults);

  // 誤答リストのトグル
  $("stats-wrong-toggle").addEventListener("click", () => {
    const list = $("stats-wrong-list");
    const isHidden = list.style.display === "none";
    list.style.display = isHidden ? "block" : "none";
    $("stats-wrong-arrow").textContent = isHidden ? "▼" : "▶";
  });

  // 初回表示
  navigateTo("screen-home");
}

document.addEventListener("DOMContentLoaded", init);
