(function () {
  window.TEXTBOOK_DATA = window.TEXTBOOK_DATA || {};
  window.TEXTBOOK_DATA["CCDV_F"] = {
  "title": "CCDV-F対策 Claude API ミニ教科書",
  "toc": [
    {
      "id": "tb-1",
      "text": "はじめに",
      "level": 2
    },
    {
      "id": "tb-2",
      "text": "第1章 APIの基本",
      "level": 2
    },
    {
      "id": "tb-3",
      "text": "1.1 前提知識：REST・JSON・HTTP",
      "level": 3
    },
    {
      "id": "tb-4",
      "text": "1.2 必須のヘッダー",
      "level": 3
    },
    {
      "id": "tb-5",
      "text": "1.3 最小のリクエスト",
      "level": 3
    },
    {
      "id": "tb-6",
      "text": "1.4 messagesのルール",
      "level": 3
    },
    {
      "id": "tb-7",
      "text": "1.5 レスポンスの構造",
      "level": 3
    },
    {
      "id": "tb-8",
      "text": "1.6 Claudeを使える場所",
      "level": 3
    },
    {
      "id": "tb-9",
      "text": "1.7 ソフトウェア工学の基礎",
      "level": 3
    },
    {
      "id": "tb-10",
      "text": "1.8 要件からアプリ設計へ",
      "level": 3
    },
    {
      "id": "tb-11",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-12",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-13",
      "text": "第2章 LLMの基礎",
      "level": 2
    },
    {
      "id": "tb-14",
      "text": "2.1 トークン",
      "level": 3
    },
    {
      "id": "tb-15",
      "text": "2.2 コンテキストウィンドウ",
      "level": 3
    },
    {
      "id": "tb-16",
      "text": "2.3 サンプリングと非決定性",
      "level": 3
    },
    {
      "id": "tb-17",
      "text": "2.4 stop_reason（止まった理由）",
      "level": 3
    },
    {
      "id": "tb-18",
      "text": "2.5 モデルの3系統",
      "level": 3
    },
    {
      "id": "tb-19",
      "text": "2.6 LLMの性質として知っておくこと",
      "level": 3
    },
    {
      "id": "tb-20",
      "text": "2.7 APIを自社サービスとして包む（REST・WebSocket）",
      "level": 3
    },
    {
      "id": "tb-21",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-22",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-23",
      "text": "第3章 ストリーミング・Vision・Extended thinking",
      "level": 2
    },
    {
      "id": "tb-24",
      "text": "3.1 ストリーミング",
      "level": 3
    },
    {
      "id": "tb-25",
      "text": "3.2 Vision（画像・PDFの入力）",
      "level": 3
    },
    {
      "id": "tb-26",
      "text": "3.3 Extended thinking / Adaptive thinking",
      "level": 3
    },
    {
      "id": "tb-27",
      "text": "3.4 機能の組み合わせで起きやすい誤り",
      "level": 3
    },
    {
      "id": "tb-28",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-29",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-30",
      "text": "第4章 Tool use（ツール呼び出し）",
      "level": 2
    },
    {
      "id": "tb-31",
      "text": "4.1 ツールの定義",
      "level": 3
    },
    {
      "id": "tb-32",
      "text": "4.2 ツール呼び出しのループ",
      "level": 3
    },
    {
      "id": "tb-33",
      "text": "4.3 並列ツール呼び出し",
      "level": 3
    },
    {
      "id": "tb-34",
      "text": "4.4 tool_choice",
      "level": 3
    },
    {
      "id": "tb-35",
      "text": "4.5 エラーの返し方",
      "level": 3
    },
    {
      "id": "tb-36",
      "text": "4.6 クライアントツールとサーバーツール",
      "level": 3
    },
    {
      "id": "tb-37",
      "text": "4.7 良いツールの設計",
      "level": 3
    },
    {
      "id": "tb-38",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-39",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-40",
      "text": "第5章 構造化出力と出力処理",
      "level": 2
    },
    {
      "id": "tb-41",
      "text": "5.1 形式を守らせる手段（弱い順）",
      "level": 3
    },
    {
      "id": "tb-42",
      "text": "5.2 防御的な出力処理",
      "level": 3
    },
    {
      "id": "tb-43",
      "text": "5.3 出力を鵜呑みにしない",
      "level": 3
    },
    {
      "id": "tb-44",
      "text": "5.4 構造化出力の使い分けと注意点",
      "level": 3
    },
    {
      "id": "tb-45",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-46",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-47",
      "text": "第6章 コストとパフォーマンス",
      "level": 2
    },
    {
      "id": "tb-48",
      "text": "6.1 コストの構造",
      "level": 3
    },
    {
      "id": "tb-49",
      "text": "6.2 プロンプトキャッシング",
      "level": 3
    },
    {
      "id": "tb-50",
      "text": "6.3 Message Batches API",
      "level": 3
    },
    {
      "id": "tb-51",
      "text": "6.4 レイテンシの改善",
      "level": 3
    },
    {
      "id": "tb-52",
      "text": "6.5 レート制限",
      "level": 3
    },
    {
      "id": "tb-53",
      "text": "6.6 モデル選定の考え方",
      "level": 3
    },
    {
      "id": "tb-54",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-55",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-56",
      "text": "第7章 エラー処理とリトライ",
      "level": 2
    },
    {
      "id": "tb-57",
      "text": "7.1 主なエラーと対応",
      "level": 3
    },
    {
      "id": "tb-58",
      "text": "7.2 リトライの作法",
      "level": 3
    },
    {
      "id": "tb-59",
      "text": "7.3 障害の切り分け",
      "level": 3
    },
    {
      "id": "tb-60",
      "text": "7.4 評価（eval）の基本",
      "level": 3
    },
    {
      "id": "tb-61",
      "text": "7.5 復旧戦略の選び方",
      "level": 3
    },
    {
      "id": "tb-62",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-63",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-64",
      "text": "第8章 プロンプトとコンテキストのエンジニアリング",
      "level": 2
    },
    {
      "id": "tb-65",
      "text": "8.1 プロンプトの原則",
      "level": 3
    },
    {
      "id": "tb-66",
      "text": "8.2 入力のサニタイズ",
      "level": 3
    },
    {
      "id": "tb-67",
      "text": "8.3 コンテキスト管理",
      "level": 3
    },
    {
      "id": "tb-68",
      "text": "8.4 プロンプトの改善例",
      "level": 3
    },
    {
      "id": "tb-69",
      "text": "8.5 プロンプト改善の進め方",
      "level": 3
    },
    {
      "id": "tb-70",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-71",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-72",
      "text": "第9章 エージェントとワークフロー",
      "level": 2
    },
    {
      "id": "tb-73",
      "text": "9.1 ワークフローとエージェントの違い",
      "level": 3
    },
    {
      "id": "tb-74",
      "text": "9.2 ワークフローの5つの型",
      "level": 3
    },
    {
      "id": "tb-75",
      "text": "9.3 エージェントの設計パターン",
      "level": 3
    },
    {
      "id": "tb-76",
      "text": "9.4 構築の手段",
      "level": 3
    },
    {
      "id": "tb-77",
      "text": "9.5 Agent SDKの基本形",
      "level": 3
    },
    {
      "id": "tb-78",
      "text": "9.6 シングルエージェントとマルチエージェント",
      "level": 3
    },
    {
      "id": "tb-79",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-80",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-81",
      "text": "第10章 MCP（Model Context Protocol）",
      "level": 2
    },
    {
      "id": "tb-82",
      "text": "10.1 3つの登場人物",
      "level": 3
    },
    {
      "id": "tb-83",
      "text": "10.2 サーバーが提供する3つのプリミティブ",
      "level": 3
    },
    {
      "id": "tb-84",
      "text": "10.3 トランスポート（通信方式）",
      "level": 3
    },
    {
      "id": "tb-85",
      "text": "10.4 拡張手段の使い分け",
      "level": 3
    },
    {
      "id": "tb-86",
      "text": "10.5 MCPサーバーの最小例",
      "level": 3
    },
    {
      "id": "tb-87",
      "text": "10.6 デプロイと運用の注意",
      "level": 3
    },
    {
      "id": "tb-88",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-89",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-90",
      "text": "第11章 セキュリティ",
      "level": 2
    },
    {
      "id": "tb-91",
      "text": "11.1 プロンプトインジェクション",
      "level": 3
    },
    {
      "id": "tb-92",
      "text": "11.2 データ漏洩とPII",
      "level": 3
    },
    {
      "id": "tb-93",
      "text": "11.3 ガードレールと安全な設計",
      "level": 3
    },
    {
      "id": "tb-94",
      "text": "11.4 Claude Codeのフック",
      "level": 3
    },
    {
      "id": "tb-95",
      "text": "11.5 シークレットとAPIキーの管理",
      "level": 3
    },
    {
      "id": "tb-96",
      "text": "11.6 フックの設定例",
      "level": 3
    },
    {
      "id": "tb-97",
      "text": "11.7 脅威と対策の対応表",
      "level": 3
    },
    {
      "id": "tb-98",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-99",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-100",
      "text": "第12章 Claude Codeの構成管理",
      "level": 2
    },
    {
      "id": "tb-101",
      "text": "12.1 CLAUDE.md（メモリ）の階層",
      "level": 3
    },
    {
      "id": "tb-102",
      "text": "12.2 settings.json",
      "level": 3
    },
    {
      "id": "tb-103",
      "text": "12.3 主要な構成要素",
      "level": 3
    },
    {
      "id": "tb-104",
      "text": "12.4 操作モード",
      "level": 3
    },
    {
      "id": "tb-105",
      "text": "12.5 モデルバージョンの固定",
      "level": 3
    },
    {
      "id": "tb-106",
      "text": "12.6 新しいリポジトリでの初期設定の流れ",
      "level": 3
    },
    {
      "id": "tb-107",
      "text": "試験の着眼点",
      "level": 3
    },
    {
      "id": "tb-108",
      "text": "知識確認問題",
      "level": 3
    },
    {
      "id": "tb-109",
      "text": "付録：用語集と試験直前チェックリスト",
      "level": 2
    },
    {
      "id": "tb-110",
      "text": "用語集（APIでの表記と意味）",
      "level": 3
    },
    {
      "id": "tb-111",
      "text": "試験直前チェックリスト",
      "level": 3
    },
    {
      "id": "tb-112",
      "text": "出典",
      "level": 2
    }
  ],
  "html": "<p>Nov 2, 2026 · @Makoto Noda</p><h2 id=\"tb-1\">はじめに</h2><p>この教科書は、APIを触ったことがない状態からCCDV-Fの出題範囲を一通り理解することを目的としています。第1〜7章がAPIそのもの（配点の約50%）、第8〜12章が設計・運用（残りの約50%）です。</p><table><thead><tr><th>章</th><th>対応ドメイン</th><th>配点の目安</th></tr></thead><tbody><tr><td>1 APIの基本</td><td>D2</td><td>33.1%の中核</td></tr><tr><td>2 LLMの基礎</td><td>D5</td><td>16.8%の一部</td></tr><tr><td>3 ストリーミング・Vision・thinking</td><td>D2</td><td>—</td></tr><tr><td>4 Tool use</td><td>D2・D8</td><td>—</td></tr><tr><td>5 構造化出力</td><td>D6</td><td>11.0%の一部</td></tr><tr><td>6 コストとパフォーマンス</td><td>D5</td><td>—</td></tr><tr><td>7 エラー処理</td><td>D4</td><td>2.6%</td></tr><tr><td>8 プロンプトとコンテキスト</td><td>D6</td><td>—</td></tr><tr><td>9 エージェントとワークフロー</td><td>D1</td><td>14.7%</td></tr><tr><td>10 MCP</td><td>D8</td><td>10.6%の一部</td></tr><tr><td>11 セキュリティ</td><td>D7</td><td>8.1%</td></tr><tr><td>12 Claude Code</td><td>D2・D3</td><td>3.1%＋構成管理</td></tr></tbody></table><p>読み方：全体で約1時間の分量です。各章は「本文 → 試験の着眼点 → 知識確認問題」の順に並んでいます。問題は解答を隠して自分で答えてから確認してください。2周目以降は、着眼点と確認問題だけを読み返すのが効率的です。</p><h2 id=\"tb-2\">第1章 APIの基本</h2><p>Claude APIは「JSONを送るとJSONが返ってくる」HTTPの窓口です。中心はMessages API（<code>POST /v1/messages</code>）の1つで、ほぼすべての機能はこのリクエストに項目を足す形で使います。</p><h3 id=\"tb-3\">1.1 前提知識：REST・JSON・HTTP</h3><table><thead><tr><th>用語</th><th>意味</th></tr></thead><tbody><tr><td>REST API</td><td>URLとHTTPメソッド（GET/POSTなど）で操作する仕組み。Messages APIはPOST</td></tr><tr><td>JSON</td><td><code>{&quot;key&quot;: &quot;value&quot;}</code> 形式のデータ。Pythonのdictとほぼ同じ</td></tr><tr><td>ヘッダー</td><td>リクエストに付ける付帯情報。認証キーやAPIバージョンを入れる</td></tr><tr><td>ステータスコード</td><td>結果の番号。200=成功、4xx=送り手の問題、5xx=サーバー側の問題</td></tr></tbody></table><h3 id=\"tb-4\">1.2 必須のヘッダー</h3><ul><li><code>x-api-key</code>：APIキー（Claude Consoleで発行）</li><li><code>anthropic-version</code>：APIのバージョン（例：<code>2023-06-01</code>）</li><li><code>content-type: application/json</code></li></ul><p>SDK（Python: <code>anthropic</code>、TypeScript: <code>@anthropic-ai/sdk</code>）を使えば、これらは自動で付きます。APIキーは環境変数 <code>ANTHROPIC_API_KEY</code> から読むのが基本です。</p><h3 id=\"tb-5\">1.3 最小のリクエスト</h3><pre><code class=\"lang-python\">import anthropic\n\nclient = anthropic.Anthropic()  # ANTHROPIC_API_KEY を自動で読む\n\nresponse = client.messages.create(\n    model=&quot;claude-sonnet-...&quot;,      # モデルID\n    max_tokens=1024,                 # 出力の上限（必須）\n    system=&quot;あなたは丁寧なアシスタントです。&quot;,  # システムプロンプト（任意）\n    messages=[\n        {&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;こんにちは&quot;}\n    ],\n)\nprint(response.content[0].text)</code></pre><p>必須パラメータは <strong><code>model</code>・<code>max_tokens</code>・<code>messages</code></strong> の3つです。</p><h3 id=\"tb-6\">1.4 messagesのルール</h3><ul><li><code>role</code> は <code>user</code> と <code>assistant</code> の2種類だけ。<strong><code>system</code> はroleではなく、トップレベルのパラメータ</strong>として渡す</li><li>基本は user → assistant → user… と交互に並べる</li><li><strong>APIはステートレス（会話を覚えない）</strong>。続きを話すときは、過去のやり取りを毎回すべて送り直す</li><li><code>content</code> は文字列でも、ブロックの配列でもよい（<code>text</code>・<code>image</code>・<code>document</code>・<code>tool_use</code>・<code>tool_result</code> など）</li><li>最後をassistantメッセージにすると、その続きから書かせる（prefill）ことができる</li></ul><h3 id=\"tb-7\">1.5 レスポンスの構造</h3><pre><code class=\"lang-json\">{\n  &quot;id&quot;: &quot;msg_...&quot;,\n  &quot;type&quot;: &quot;message&quot;,\n  &quot;role&quot;: &quot;assistant&quot;,\n  &quot;model&quot;: &quot;claude-sonnet-...&quot;,\n  &quot;content&quot;: [{&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;こんにちは！&quot;}],\n  &quot;stop_reason&quot;: &quot;end_turn&quot;,\n  &quot;usage&quot;: {&quot;input_tokens&quot;: 25, &quot;output_tokens&quot;: 12}\n}</code></pre><ul><li><code>content</code>：<strong>配列</strong>。テキストのほか、ツール呼び出しや思考過程のブロックが入る</li><li><code>stop_reason</code>：止まった理由（第2章）</li><li><code>usage</code>：課金の元になるトークン数。キャッシュ利用時は <code>cache_creation_input_tokens</code>・<code>cache_read_input_tokens</code> も入る</li></ul><h3 id=\"tb-8\">1.6 Claudeを使える場所</h3><table><thead><tr><th>経路</th><th>特徴</th></tr></thead><tbody><tr><td>Claude API（Anthropic直接）</td><td>新機能が最も早く使える</td></tr><tr><td>Amazon Bedrock / Google Vertex AI など</td><td>クラウド事業者経由の呼び出し。<strong>モデルIDの書き方や認証方式が異なる</strong>、一部機能の提供時期が違う</td></tr><tr><td>Claude Code / Claude Desktop / claude.ai</td><td>完成品のアプリ。開発者向けにはClaude CodeとAgent SDKが重要</td></tr></tbody></table><h3 id=\"tb-9\">1.7 ソフトウェア工学の基礎</h3><p>D2で最も配点が大きいサブスキル（7.4%）です。Claude固有の知識ではなく、一般的な開発の作法が問われます。</p><table><thead><tr><th>テーマ</th><th>押さえる点</th></tr></thead><tbody><tr><td>非同期処理</td><td>APIの待ち時間は長いため、複数の独立したリクエストは <code>async/await</code> で並列に投げる。レート制限の範囲内に同時実行数を抑える</td></tr><tr><td>バージョン管理</td><td>プロンプト、ツール定義、設定ファイルもコードと同じくgitで管理し、変更履歴を残す</td></tr><tr><td>コードレビュー</td><td>Claudeが書いたコードも人間がレビューする。プロンプトの変更もレビュー対象</td></tr><tr><td>環境の分離</td><td>開発・検証・本番でAPIキーや設定を分ける</td></tr><tr><td>テスト</td><td>決まった入力に対して期待する出力が得られるかを自動で確認する（第7章のeval）</td></tr></tbody></table><pre><code class=\"lang-python\">import asyncio\nimport anthropic\n\nclient = anthropic.AsyncAnthropic()\n\nasync def ask(question):\n    r = await client.messages.create(\n        model=&quot;claude-haiku-...&quot;, max_tokens=512,\n        messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: question}])\n    return r.content[0].text\n\nasync def main(questions):\n    # 独立した質問を同時に処理する\n    return await asyncio.gather(*(ask(q) for q in questions))</code></pre><h3 id=\"tb-10\">1.8 要件からアプリ設計へ</h3><p>要件を受け取ったら、機能だけでなく<strong>非機能要件</strong>を確認してから設計します。</p><table><thead><tr><th>確認すること</th><th>設計への影響</th></tr></thead><tbody><tr><td>応答速度はどれくらい必要か</td><td>モデルの選択、ストリーミング、Batchesを使えるか</td></tr><tr><td>1日の処理件数と予算</td><td>モデルの選択、キャッシング、Batches</td></tr><tr><td>精度はどれくらい必要か</td><td>上位モデル、thinking、検証の仕組み</td></tr><tr><td>データをどこに置けるか</td><td>Anthropic直接か、クラウド事業者経由か</td></tr><tr><td>誰が使うか</td><td>API組み込みのアプリか、Claude Code・claude.aiなど既存の製品で足りるか</td></tr></tbody></table><p>システムのライフサイクルは「要件定義 → 設計 → 実装 → テスト（eval） → デプロイ → 監視 → 改善・モデル更新」です。LLMアプリでは、<strong>モデルの更新もリリースと同じ扱い</strong>にして、evalで確認してから切り替えます。</p><h3 id=\"tb-11\">試験の着眼点</h3><ul><li>systemはroleではなくトップレベル</li><li>会話履歴はクライアント側で保持して毎回送る</li><li><code>content</code> は配列。<code>content[0].text</code> だけを見るコードは、ツール呼び出しや思考ブロックが来ると壊れる</li><li>本番ではモデルIDを<strong>日付付きのスナップショットに固定</strong>し、エイリアスは避ける</li></ul><h3 id=\"tb-12\">知識確認問題</h3><div class=\"kc\" data-kc=\"s1-q1\"></div><div class=\"kc\" data-kc=\"s1-q2\"></div><div class=\"kc\" data-kc=\"s1-q3\"></div><div class=\"kc\" data-kc=\"s1-q4\"></div><h2 id=\"tb-13\">第2章 LLMの基礎</h2><p>LLMは「次に来るトークンを確率的に選び続ける」仕組みです。この性質から、トークン課金・コンテキストの上限・出力の揺らぎが生まれます。</p><h3 id=\"tb-14\">2.1 トークン</h3><ul><li>テキストをモデルが処理する単位。英語ではおよそ1単語＝1〜2トークン、<strong>日本語は同じ内容でもトークン数が多くなりやすい</strong></li><li>課金・上限・速度はすべてトークン単位で決まる</li><li>送信前の見積もりには、トークン数を数えるエンドポイント（count tokens）を使う</li></ul><h3 id=\"tb-15\">2.2 コンテキストウィンドウ</h3><ul><li>1回のリクエストで扱える上限（入力＋出力の合計）。標準で20万トークン級、一部のモデルや設定でさらに大きい</li><li><code>max_tokens</code> は<strong>出力の上限</strong>。入力の上限ではない</li><li>上限に余裕があっても、<strong>詰め込みすぎると精度が落ちる</strong>（第8章のコンテキスト肥大化）</li></ul><h3 id=\"tb-16\">2.3 サンプリングと非決定性</h3><table><thead><tr><th>パラメータ</th><th>役割</th><th>使い分け</th></tr></thead><tbody><tr><td><code>temperature</code></td><td>出力のランダムさ（0〜1）</td><td>分類・抽出は低く、アイデア出しは高く</td></tr><tr><td><code>top_p</code> / <code>top_k</code></td><td>候補の絞り込み</td><td>通常はtemperatureだけを調整する</td></tr><tr><td><code>stop_sequences</code></td><td>この文字列が出たら停止</td><td>区切り記号で出力を止めたいとき</td></tr></tbody></table><p><strong>temperatureを0にしても、出力が完全に同じになる保証はありません。</strong> 再現性が必要な処理は、構造化出力と検証で吸収する設計にします。</p><h3 id=\"tb-17\">2.4 stop_reason（止まった理由）</h3><table><thead><tr><th>値</th><th>意味</th><th>アプリの対応</th></tr></thead><tbody><tr><td><code>end_turn</code></td><td>自然に回答を終えた</td><td>結果を使う</td></tr><tr><td><code>max_tokens</code></td><td>出力上限に達して途中で切れた</td><td>上限を上げる、または続きを生成させる</td></tr><tr><td><code>stop_sequence</code></td><td>指定した停止文字列が出た</td><td><code>stop_sequence</code> に該当文字列が入る</td></tr><tr><td><code>tool_use</code></td><td>ツールを呼びたい</td><td>ツールを実行して結果を返す（第4章）</td></tr><tr><td><code>pause_turn</code></td><td>サーバー側ツールの長い処理が一時停止した</td><td>そのまま会話を送り返して続行させる</td></tr><tr><td><code>refusal</code></td><td>安全上の理由で応答を拒否した</td><td>ユーザーへの案内や入力の見直し</td></tr></tbody></table><h3 id=\"tb-18\">2.5 モデルの3系統</h3><table><thead><tr><th>系統</th><th>強み</th><th>典型的な用途</th></tr></thead><tbody><tr><td>Opus</td><td>最高性能。複雑な推論、長いエージェント作業</td><td>難しい分析、設計、高度なコーディング</td></tr><tr><td>Sonnet</td><td>性能と速度・コストのバランス</td><td>汎用の本番アプリ、コーディング、エージェント</td></tr><tr><td>Haiku</td><td>最速・最安</td><td>大量の分類、ルーティング、リアルタイム応答、サブエージェント</td></tr></tbody></table><h3 id=\"tb-19\">2.6 LLMの性質として知っておくこと</h3><ul><li><strong>ハルシネーション</strong>：もっともらしい誤りを生成することがある。根拠資料を渡し、「わからなければ不明と答える」よう指示すると減らせる</li><li><strong>知識のカットオフ</strong>：学習データには期限がある。最新情報はツール（Web検索など）や資料で渡す</li><li><strong>位置による注意の偏り</strong>：長いコンテキストの中ほどにある情報は見落とされやすい。重要な指示は最後、資料は前に置く</li><li><strong>トークン数の見積もり</strong>：送信前にcount tokensのエンドポイントで数えると、コストや上限超過を事前に防げる</li></ul><h3 id=\"tb-20\">2.7 APIを自社サービスとして包む（REST・WebSocket）</h3><p>本番では、ブラウザやアプリから直接Claudeを呼ばず、<strong>自社のバックエンドがClaude APIを呼び出す</strong>構成にします。D5の「技術基礎」（6.1%）はこの部分です。</p><table><thead><tr><th>論点</th><th>押さえる点</th></tr></thead><tbody><tr><td>タイムアウト</td><td>長い生成は時間がかかる。HTTPのタイムアウトを十分に取るか、ストリーミングを使う</td></tr><tr><td>ストリーミングの中継</td><td>Claudeから受けたSSEを、自社のクライアントへSSEやWebSocketで中継する</td></tr><tr><td>WebSocket</td><td>双方向の常時接続。チャットのように、ユーザーとの往復が多い画面に向いている</td></tr><tr><td>リトライと冪等性</td><td>再送しても二重処理にならないよう、リクエストIDで重複を判定する</td></tr><tr><td>ログと監視</td><td>リクエストID、<code>stop_reason</code>、<code>usage</code>、レイテンシ、エラー率を記録する</td></tr><tr><td>認証</td><td>自社ユーザーの認証は自社で行い、Claude APIのキーはサーバー内だけで使う</td></tr></tbody></table><h3 id=\"tb-21\">試験の着眼点</h3><ul><li><code>max_tokens</code> は出力の上限。<code>stop_reason: max_tokens</code> は「途中で切れた」のサイン</li><li>「必ず同じ出力」を前提にした設計は誤り</li><li>モデル選定は「品質・レイテンシ・コスト」のトレードオフ。<strong>要件を満たす最も軽いモデル</strong>を選び、難しい部分だけ上位モデルへ振り分ける</li></ul><h3 id=\"tb-22\">知識確認問題</h3><div class=\"kc\" data-kc=\"s2-q1\"></div><div class=\"kc\" data-kc=\"s2-q2\"></div><div class=\"kc\" data-kc=\"s2-q3\"></div><div class=\"kc\" data-kc=\"s2-q4\"></div><h2 id=\"tb-23\">第3章 ストリーミング・Vision・Extended thinking</h2><p>いずれもMessages APIのリクエストに項目を足すだけで使えます。試験では「いつ使うか」と「レスポンスがどう変わるか」が問われます。</p><h3 id=\"tb-24\">3.1 ストリーミング</h3><p><code>stream=True</code> にすると、回答を最後まで待たずに少しずつ受け取れます（SSE：Server-Sent Events）。<strong>体感の待ち時間は短くなりますが、コストは変わりません。</strong></p><p>イベントの順序：</p><ol><li><code>message_start</code>：メッセージの開始（id、入力トークン数など）</li><li><code>content_block_start</code>：ブロック（テキストやツール呼び出し）の開始</li><li><code>content_block_delta</code>：中身の断片。テキストは <code>text_delta</code>、ツールの引数は <code>input_json_delta</code>（JSONの断片なので、揃うまでパースしない）</li><li><code>content_block_stop</code>：ブロックの終了（2〜4をブロックの数だけ繰り返す）</li><li><code>message_delta</code>：<strong>最終的な <code>stop_reason</code> と出力トークン数</strong></li><li><code>message_stop</code>：終了</li></ol><p>途中で <code>ping</code> イベントや <code>error</code> イベントが届くこともあります。長い出力（大きな <code>max_tokens</code>）では、タイムアウトを避けるためにストリーミングが推奨されます。</p><h3 id=\"tb-25\">3.2 Vision（画像・PDFの入力）</h3><ul><li><code>content</code> に <code>image</code> ブロックを入れる。データはbase64またはURLで渡す</li><li>対応形式はJPEG・PNG・GIF・WebP。PDFは <code>document</code> ブロックで渡す</li><li>画像もトークンとして課金される（大きい画像ほど多い）</li><li>画像は質問文より<strong>前</strong>に置くと精度が上がりやすい</li></ul><h3 id=\"tb-26\">3.3 Extended thinking / Adaptive thinking</h3><p>回答の前に、モデルに内部で考えさせる機能です。複雑な推論、数学、多段階の計画で精度が上がります。</p><ul><li>有効にすると、レスポンスの <code>content</code> に <code>thinking</code> ブロックが先に入り、その後に <code>text</code> ブロックが続く</li><li><strong>2つの方式</strong>がある<ul><li>手動（extended thinking）：<code>thinking: {&quot;type&quot;: &quot;enabled&quot;, &quot;budget_tokens&quot;: N}</code>。予算は1,024トークン以上かつ <code>max_tokens</code> 未満</li><li>適応型（adaptive thinking）：<code>thinking: {&quot;type&quot;: &quot;adaptive&quot;}</code>。考えるかどうか、どれだけ考えるかをモデルが判断し、深さは <code>effort</code> で調整する。新しいモデルでは推奨、または唯一の方式（手動方式を送るとエラーになるモデルもある）</li></ul></li><li>思考トークンも<strong>出力トークンとして課金</strong>される。レイテンシも増える</li><li><strong>ツールを併用する場合、thinkingブロックは改変せずにそのまま送り返す</strong>（推論の継続と署名による検証のため）</li><li><strong>併用できないもの</strong>：temperature・top_p・top_kの変更、ツールの強制（<code>tool_choice</code> の <code>any</code> や特定ツールの指定）、prefill</li><li>適応型thinkingでは、ツール呼び出しの合間にも考える（interleaved thinking）ため、エージェント用途で効果が大きい</li></ul><h3 id=\"tb-27\">3.4 機能の組み合わせで起きやすい誤り</h3><table><thead><tr><th>誤り</th><th>正しい理解</th></tr></thead><tbody><tr><td>ストリーミングでツール引数のJSONを断片ごとにパースする</td><td><code>input_json_delta</code> は断片なので、<code>content_block_stop</code> まで連結してからパースする</td></tr><tr><td><code>content[0]</code> を常にテキストとみなす</td><td>thinkingを有効にすると先頭はthinkingブロックになる。<code>type</code> を見て取り出す</td></tr><tr><td>thinkingを使いながらtemperatureを調整する</td><td>併用できない。thinkingを使うならサンプリングの調整はしない</td></tr><tr><td>大量の画像を高解像度のまま送る</td><td>画像のサイズに応じてトークンが増える。必要な解像度に縮小してから送る</td></tr></tbody></table><h3 id=\"tb-28\">試験の着眼点</h3><ul><li>ストリーミングはUX改善のための機能で、コスト削減にはならない</li><li>最終的な <code>stop_reason</code> は <code>message_delta</code> に入る</li><li>thinkingは「難しい問題」に使う。単純な分類に使うのはコストの無駄</li><li>ツール併用時にthinkingブロックを削ったり書き換えたりするとエラーになる</li></ul><h3 id=\"tb-29\">知識確認問題</h3><div class=\"kc\" data-kc=\"s3-q1\"></div><div class=\"kc\" data-kc=\"s3-q2\"></div><div class=\"kc\" data-kc=\"s3-q3\"></div><div class=\"kc\" data-kc=\"s3-q4\"></div><h2 id=\"tb-30\">第4章 Tool use（ツール呼び出し）</h2><p>Claudeは自分では関数を実行しません。「このツールをこの引数で呼んでほしい」と依頼し、<strong>実行するのはアプリ側</strong>です。この往復（ループ）を理解することが、D1・D2・D8すべての土台になります。</p><h3 id=\"tb-31\">4.1 ツールの定義</h3><pre><code class=\"lang-python\">tools = [{\n    &quot;name&quot;: &quot;get_weather&quot;,\n    &quot;description&quot;: &quot;指定した都市の現在の天気を返す。予報には使わない。&quot;,\n    &quot;input_schema&quot;: {\n        &quot;type&quot;: &quot;object&quot;,\n        &quot;properties&quot;: {\n            &quot;city&quot;: {&quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;都市名。例: Tokyo&quot;}\n        },\n        &quot;required&quot;: [&quot;city&quot;]\n    }\n}]</code></pre><ul><li><code>name</code>・<code>description</code>・<code>input_schema</code>（JSON Schema）の3つで定義する</li><li><strong>descriptionが最重要</strong>。何をするか、いつ使うか、いつ使わないか、引数の例を書く。ツールの取り違えは、まず説明文の改善で直す</li></ul><h3 id=\"tb-32\">4.2 ツール呼び出しのループ</h3><ol><li>ツール定義を付けてリクエストする</li><li>Claudeが <code>stop_reason: &quot;tool_use&quot;</code> と、<code>tool_use</code> ブロック（<code>id</code>・<code>name</code>・<code>input</code>）を返す</li><li>アプリが実際に関数を実行する</li><li>assistantの応答をそのまま履歴に追加し、続けて <strong>userメッセージ</strong> に <code>tool_result</code> ブロックを入れて再リクエストする</li><li>Claudeが結果を読んで回答する。また別のツールを呼ぶこともある（2に戻る）</li><li><code>stop_reason: &quot;end_turn&quot;</code> になったら終了</li></ol><p>&amp;#91;embedded content: tool useのループ · stop_reasonで分岐]</p><p><code>stop_reason</code> が <code>tool_use</code> の間はループを続け、<code>end_turn</code> になったら終了します。</p><pre><code class=\"lang-python\"># 4の部分\nmessages.append({&quot;role&quot;: &quot;assistant&quot;, &quot;content&quot;: response.content})\nmessages.append({&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: [\n    {&quot;type&quot;: &quot;tool_result&quot;,\n     &quot;tool_use_id&quot;: block.id,      # tool_use の id と必ず一致させる\n     &quot;content&quot;: &quot;晴れ、18℃&quot;}\n]})</code></pre><h3 id=\"tb-33\">4.3 並列ツール呼び出し</h3><p>1回の応答に複数の <code>tool_use</code> ブロックが入ることがあります。その場合、<strong>すべての <code>tool_result</code> を1つのuserメッセージにまとめて</strong>返します。<code>tool_result</code> はuserメッセージの先頭に置き、その後にテキストを続けます。</p><h3 id=\"tb-34\">4.4 tool_choice</h3><table><thead><tr><th>値</th><th>動き</th></tr></thead><tbody><tr><td><code>auto</code>（既定）</td><td>使うかどうかをClaudeが判断する</td></tr><tr><td><code>any</code></td><td>何かしらのツールを必ず使う</td></tr><tr><td><code>tool</code>（名前を指定）</td><td>指定したツールを必ず使う。構造化出力の強制にも使える</td></tr><tr><td><code>none</code></td><td>ツールを使わせない</td></tr></tbody></table><h3 id=\"tb-35\">4.5 エラーの返し方</h3><ul><li>失敗しても例外で落とさず、<code>tool_result</code> に <strong><code>is_error: true</code></strong> と、原因と次に取れる行動がわかるメッセージを入れて返す</li><li>例：「顧客ID 123は存在しません。search_customerで名前から検索してください」</li><li>空文字列や曖昧な「エラー」だけでは、Claudeは次の行動を決められない</li></ul><h3 id=\"tb-36\">4.6 クライアントツールとサーバーツール</h3><table><thead><tr><th>種類</th><th>実行する場所</th><th>例</th></tr></thead><tbody><tr><td>クライアントツール</td><td>自分のアプリ</td><td>社内DB検索、社内API呼び出し</td></tr><tr><td>サーバーツール</td><td>Anthropic側</td><td>Web検索、コード実行など。結果はレスポンスに直接入る</td></tr></tbody></table><h3 id=\"tb-37\">4.7 良いツールの設計</h3><table><thead><tr><th>原則</th><th>具体例</th></tr></thead><tbody><tr><td>説明文は詳しく</td><td>用途、使う場面、使わない場面、各引数の意味と例、返り値の形を書く</td></tr><tr><td>似たツールを増やさない</td><td><code>search_orders</code> と <code>find_orders</code> のような重複は、1つに統合するか名前と説明で明確に区別する</td></tr><tr><td>返す情報は必要な分だけ</td><td>大量のログや全件データを返さず、要約・件数制限・ページングを使う。コンテキストの肥大化を防ぐ</td></tr><tr><td>人が読める値を返す</td><td>内部IDだけでなく、名前などモデルが判断に使える情報を含める</td></tr><tr><td>引数を厳密にする</td><td><code>strict: true</code> を付けると、ツール名と引数がスキーマどおりであることが保証される（strict tool use）</td></tr><tr><td>危険な操作は分ける</td><td>読み取り用と書き込み・削除用のツールを分け、書き込み側には承認を挟む</td></tr></tbody></table><p><strong>SDKの補助機能</strong>：SDKには、tool useのループ（呼び出し → 実行 → 結果の返却）を自動で回す仕組み（Tool Runner）もあります。仕組みを理解したうえで、実装を簡略化するために使います。</p><h3 id=\"tb-38\">試験の着眼点</h3><ul><li><code>tool_result</code> は<strong>userロール</strong>、<code>tool_use_id</code> を一致させる</li><li>並列呼び出しの結果は1メッセージにまとめる</li><li>ループの終了は <code>stop_reason</code> で判定する。<strong>テキストに「完了」と書かれているか</strong>で判定するのはアンチパターン</li><li>無限ループを防ぐため、最大反復回数や予算の上限を設ける</li><li>ツールは少数・明確に。似たツールが多いと取り違えが増える</li></ul><h3 id=\"tb-39\">知識確認問題</h3><div class=\"kc\" data-kc=\"s4-q1\"></div><div class=\"kc\" data-kc=\"s4-q2\"></div><div class=\"kc\" data-kc=\"s4-q3\"></div><div class=\"kc\" data-kc=\"s4-q4\"></div><div class=\"kc\" data-kc=\"s4-q5\"></div><h2 id=\"tb-40\">第5章 構造化出力と出力処理</h2><p>本番環境で出力をプログラムが読む場合は、「お願いして形式を守らせる」のではなく「仕組みで強制し、検証する」のが正解です。</p><h3 id=\"tb-41\">5.1 形式を守らせる手段（弱い順）</h3><table><thead><tr><th>手段</th><th>確実性</th><th>備考</th></tr></thead><tbody><tr><td>プロンプトで「JSONで答えて」と書く</td><td>低い</td><td>前置き文や説明が混ざることがある</td></tr><tr><td>出力例（few-shot）を示す</td><td>中</td><td>形式が安定しやすい</td></tr><tr><td>ツールの <code>input_schema</code> で受け取る（<code>tool_choice</code> で強制）</td><td>高い</td><td>引数としてJSONが返る</td></tr><tr><td>JSON outputs（<code>output_config.format</code> に <code>json_schema</code> を指定）</td><td>保証される</td><td>制約付きデコーディングで、スキーマに沿った応答だけを生成する</td></tr><tr><td>strict tool use（ツール定義に <code>strict: true</code>）</td><td>保証される</td><td>ツール名と引数がスキーマどおりであることを保証する</td></tr></tbody></table><h3 id=\"tb-42\">5.2 防御的な出力処理</h3><ul><li>強制していても、<strong>受け取り側でスキーマ検証</strong>を行う（Pythonなら Pydantic や jsonschema）</li><li>検証に失敗したら、エラー内容を添えて再試行する。回数には上限を設ける</li><li><code>stop_reason: max_tokens</code> で途中で切れたJSONは壊れているため、パースする前に確認する</li><li>正規表現で無理やり抜き出す方法は、壊れやすいため最後の手段</li></ul><h3 id=\"tb-43\">5.3 出力を鵜呑みにしない</h3><ul><li>自信がありそうな文章でも、事実の誤りやもっともらしい捏造（ハルシネーション）があり得る</li><li>金額、ID、日付など重要な値は、元データやツールの結果と突き合わせる</li><li>根拠となる資料を渡し、「資料にない場合は『不明』と答える」と指示すると捏造が減る</li></ul><h3 id=\"tb-44\">5.4 構造化出力の使い分けと注意点</h3><table><thead><tr><th>やりたいこと</th><th>使う機能</th></tr></thead><tbody><tr><td>Claudeの<strong>回答そのもの</strong>を決まったJSONにしたい（抽出、レポート、API応答）</td><td>JSON outputs</td></tr><tr><td><strong>ツールに渡す引数</strong>の型を保証したい（エージェント）</td><td>strict tool use</td></tr><tr><td>両方</td><td>同じリクエストで併用できる</td></tr></tbody></table><pre><code class=\"lang-python\">from pydantic import BaseModel\n\nclass Ticket(BaseModel):\n    category: str\n    priority: int\n\nresponse = client.messages.parse(   # SDKの補助機能\n    model=&quot;claude-sonnet-...&quot;, max_tokens=512,\n    output_format=Ticket,\n    messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;問い合わせ文: ...&quot;}])\nticket = response.parsed_output     # 検証済みのTicketオブジェクト</code></pre><p>注意点：</p><ul><li>JSON Schemaの機能には一部制限がある。複雑すぎるスキーマは受け付けられないことがある</li><li>新しいスキーマの初回リクエストは、準備のため少し遅くなる</li><li>スキーマの構造を変えると、プロンプトキャッシュが無効になる</li><li>形式は保証されても、<strong>中身の正しさ</strong>（値が事実として正しいか）は保証されない。業務ルールの検証は引き続き必要</li></ul><h3 id=\"tb-45\">試験の着眼点</h3><ul><li>「大文字で強調する」「何度も念押しする」は正解にならない</li><li>正解の型は「スキーマで強制 → 検証 → 失敗時は再試行」</li><li>出力をそのままDBやコマンドに流さない（第11章のセキュリティにもつながる）</li></ul><h3 id=\"tb-46\">知識確認問題</h3><div class=\"kc\" data-kc=\"s5-q1\"></div><div class=\"kc\" data-kc=\"s5-q2\"></div><div class=\"kc\" data-kc=\"s5-q3\"></div><div class=\"kc\" data-kc=\"s5-q4\"></div><h2 id=\"tb-47\">第6章 コストとパフォーマンス</h2><p>コスト削減の3本柱は「軽いモデルを選ぶ」「繰り返し送る部分をキャッシュする」「急がない処理をバッチにする」です。</p><h3 id=\"tb-48\">6.1 コストの構造</h3><ul><li>料金 ＝ 入力トークン × 単価 ＋ 出力トークン × 単価。<strong>出力の単価は入力より高い</strong></li><li>モデルが上位になるほど単価が上がる（Haiku ＜ Sonnet ＜ Opus）</li><li>thinkingのトークンも出力として課金される</li></ul><h3 id=\"tb-49\">6.2 プロンプトキャッシング</h3><p>毎回同じ内容（長いシステムプロンプト、資料、ツール定義）を送る場合に、2回目以降を安く速く処理する仕組みです。</p><ul><li><strong>明示的なキャッシュ</strong>：キャッシュしたい範囲の最後のブロックに <code>&quot;cache_control&quot;: {&quot;type&quot;: &quot;ephemeral&quot;}</code> を付ける（ブレークポイント、最大4か所）</li><li><strong>自動キャッシュ</strong>：リクエストのトップレベルに <code>cache_control</code> を1つ付けると、最後のキャッシュ可能なブロックに自動でブレークポイントが置かれ、会話が伸びるたびに前へ移動する。明示的なブレークポイントと併用できる</li><li>**先頭からの完全一致（プレフィックス）**でヒットする。順序は tools → system → messages</li><li>先頭に時刻やユーザー名など毎回変わる値があると、一度もヒットしない。変わる内容はブレークポイントより<strong>後ろ</strong>に置く</li><li>料金の倍率（通常の入力単価に対して）：書き込みは5分TTLで1.25倍、1時間TTLで2倍。読み込みは0.1倍（9割引き）。Batchesの割引とも重ねられる</li><li>有効期限（TTL）は既定で5分（使われるたびに延長）。<code>&quot;ttl&quot;: &quot;1h&quot;</code> で1時間にできる</li><li>キャッシュできる最小トークン数がモデルごとにある（およそ1,024〜4,096）。足りないとエラーにはならず、黙ってキャッシュされない</li><li>効果は <code>usage</code> の <code>cache_creation_input_tokens</code>（書き込み）と <code>cache_read_input_tokens</code>（読み込み）で確認する</li></ul><h3 id=\"tb-50\">6.3 Message Batches API</h3><ul><li>大量のリクエストをまとめて送り、<strong>非同期で処理</strong>する。料金は通常の<strong>50%</strong></li><li>結果は24時間以内に返る（多くはもっと早い）。リアルタイム応答には使えない</li><li>各リクエストに <code>custom_id</code> を付け、結果との対応付けに使う</li><li>夜間の一括分類、データの一括変換、評価（eval）の大量実行に向いている</li><li>キャッシングと併用できる</li></ul><h3 id=\"tb-51\">6.4 レイテンシの改善</h3><table><thead><tr><th>手段</th><th>効果</th></tr></thead><tbody><tr><td>ストリーミング</td><td>最初の文字が表示されるまでの時間を短くする（体感の改善）</td></tr><tr><td>軽いモデル</td><td>処理そのものが速くなる</td></tr><tr><td>プロンプトキャッシング</td><td>長い入力の処理時間を短くする</td></tr><tr><td>出力を短くする指示、<code>max_tokens</code> の調整</td><td>生成時間を減らす</td></tr><tr><td>並列化</td><td>独立した処理を同時に実行する</td></tr></tbody></table><h3 id=\"tb-52\">6.5 レート制限</h3><ul><li>1分あたりのリクエスト数（RPM）、入力トークン数（ITPM）、出力トークン数（OTPM）に上限がある</li><li>超えると429エラー。<code>retry-after</code> ヘッダーに従って待つ（第7章）</li></ul><h3 id=\"tb-53\">6.6 モデル選定の考え方</h3><p>試験では「要件を満たす最も軽い構成」が正解になりやすいです。</p><ol><li>まずタスクの難しさを見る：分類・抽出・定型の要約なら軽いモデルで足りることが多い</li><li>速度とコストの制約を確認する：リアルタイム応答か、翌日まででよいか</li><li>evalで精度を測り、足りなければ上位モデルやthinkingを検討する</li><li>混在するならルーティング：簡単な依頼は軽いモデル、難しい依頼だけ上位モデルへ振り分ける</li><li>エージェントでは役割で分ける：計画や難しい判断は上位モデル、大量の下調べはサブエージェントに軽いモデル</li></ol><p><strong>コストの試算例</strong>：1件あたり入力2,000トークン・出力300トークンの処理を1日10万件行う場合、入力2億トークン・出力3,000万トークンになります。同じ長い前置きが入力の大半を占めるならキャッシング、翌朝まででよいならBatchesを組み合わせると、大幅に削減できます。</p><h3 id=\"tb-54\">試験の着眼点</h3><ul><li>「大量・単純・急がない」→ Haiku＋Batches</li><li>「同じ長い前置きを毎回送る」→ キャッシング。ヒットしない原因は先頭の可変値を疑う</li><li>「待ち時間が気になる」→ ストリーミング（ただしコストは下がらない）</li><li>予算管理は、リクエストごとの <code>max_tokens</code>、エージェントの反復回数、<code>usage</code> の監視で行う</li></ul><h3 id=\"tb-55\">知識確認問題</h3><div class=\"kc\" data-kc=\"s6-q1\"></div><div class=\"kc\" data-kc=\"s6-q2\"></div><div class=\"kc\" data-kc=\"s6-q3\"></div><div class=\"kc\" data-kc=\"s6-q4\"></div><h2 id=\"tb-56\">第7章 エラー処理とリトライ</h2><p>エラーは「リトライすれば直るもの」と「リトライしても直らないもの」に分けて対応します。</p><h3 id=\"tb-57\">7.1 主なエラーと対応</h3><table><thead><tr><th>コード</th><th>種類</th><th>原因</th><th>対応</th></tr></thead><tbody><tr><td>400</td><td>invalid_request_error</td><td>リクエストの形式や値の誤り</td><td><strong>リトライしない</strong>。リクエストを修正する</td></tr><tr><td>401</td><td>authentication_error</td><td>APIキーの誤り・未設定</td><td>キーを確認する</td></tr><tr><td>403</td><td>permission_error</td><td>権限がない</td><td>権限やプランを確認する</td></tr><tr><td>404</td><td>not_found_error</td><td>モデルIDなどが存在しない</td><td>IDを確認する</td></tr><tr><td>413</td><td>request_too_large</td><td>リクエストが大きすぎる</td><td>入力を減らす・分割する</td></tr><tr><td>429</td><td>rate_limit_error</td><td>レート制限を超えた</td><td><code>retry-after</code> に従い、指数バックオフでリトライ</td></tr><tr><td>500</td><td>api_error</td><td>サーバー内部のエラー</td><td>指数バックオフでリトライ</td></tr><tr><td>529</td><td>overloaded_error</td><td>サーバーが混雑している</td><td>指数バックオフでリトライ。軽いモデルへの切り替えも検討</td></tr></tbody></table><h3 id=\"tb-58\">7.2 リトライの作法</h3><ul><li><strong>指数バックオフ</strong>：待ち時間を1秒、2秒、4秒…と倍に増やす。ジッター（ランダムなずれ）を加えて、一斉の再送を避ける</li><li>リトライ回数に上限を設ける</li><li>SDKには自動リトライ機能がある（回数やタイムアウトは設定で変更できる）</li><li>4xx（429を除く）はリトライしても同じ結果になる</li></ul><h3 id=\"tb-59\">7.3 障害の切り分け</h3><p>問題が起きたら、まず「<strong>統合層（コード・ネットワーク・API）の問題</strong>」か「<strong>モデルの出力の問題</strong>」かを切り分けます。</p><table><thead><tr><th>症状</th><th>疑う場所</th></tr></thead><tbody><tr><td>HTTPエラー、タイムアウト、パース失敗</td><td>統合層（リクエストの形式、ネットワーク、レスポンスの扱い方）</td></tr><tr><td>応答は返るが内容がおかしい</td><td>モデルの出力（プロンプト、コンテキスト、ツールの説明）</td></tr><tr><td>出力が途中で切れる</td><td><code>stop_reason: max_tokens</code> を確認する</td></tr><tr><td>ツールを呼ばない・取り違える</td><td>ツールのdescription、<code>tool_choice</code></td></tr></tbody></table><p>リクエストとレスポンス、<code>stop_reason</code>、<code>usage</code>、リクエストIDをログに残しておくと切り分けが速くなります。</p><h3 id=\"tb-60\">7.4 評価（eval）の基本</h3><ul><li>期待する出力を持つテストケースを用意し、プロンプトやモデルを変えるたびに自動で採点する</li><li>採点方法：完全一致・ルールベース（コードでチェック）・LLMによる採点</li><li>モデルのバージョンを上げる前に、evalで性能が落ちないことを確認する</li></ul><h3 id=\"tb-61\">7.5 復旧戦略の選び方</h3><table><thead><tr><th>状況</th><th>復旧戦略</th></tr></thead><tbody><tr><td>一時的な混雑やレート制限</td><td>指数バックオフでリトライ</td></tr><tr><td>混雑が続く</td><td>別のモデルや別のリージョン・提供経路へのフォールバック</td></tr><tr><td>出力の形式不正</td><td>エラー内容を添えて再生成を依頼する（回数に上限）</td></tr><tr><td>ツールの失敗</td><td><code>is_error</code> で返し、Claudeに別の手段を選ばせる</td></tr><tr><td>何度やっても失敗</td><td>処理を止めて人間に引き継ぐ。部分的な結果と失敗の理由を残す</td></tr></tbody></table><p>エージェントでは、1つの失敗が後続の処理に連鎖しやすいため、<strong>途中の結果を保存し、途中から再開できる</strong>設計にしておくと復旧が容易になります。</p><h3 id=\"tb-62\">試験の着眼点</h3><ul><li>429/500/529 はリトライ、400系（429以外）は修正</li><li>404はリトライしても無駄</li><li>「まず統合層かモデル出力かを切り分ける」が定番の正解</li></ul><h3 id=\"tb-63\">知識確認問題</h3><div class=\"kc\" data-kc=\"s7-q1\"></div><div class=\"kc\" data-kc=\"s7-q2\"></div><div class=\"kc\" data-kc=\"s7-q3\"></div><div class=\"kc\" data-kc=\"s7-q4\"></div><h2 id=\"tb-64\">第8章 プロンプトとコンテキストのエンジニアリング</h2><p>プロンプトエンジニアリングは「何をどう指示するか」、コンテキストエンジニアリングは「限られた枠に何を入れ、何を捨てるか」です。</p><h3 id=\"tb-65\">8.1 プロンプトの原則</h3><table><thead><tr><th>原則</th><th>具体例</th></tr></thead><tbody><tr><td>明確・具体的に</td><td>目的、読み手、出力形式、長さ、制約を書く</td></tr><tr><td>理由を添える</td><td>「〜なので箇条書きにして」と書くと汎化しやすい</td></tr><tr><td>役割をsystemで与える</td><td>「あなたはSAP移行の検証担当です」</td></tr><tr><td>構造化する</td><td>XMLタグ（<code>&lt;document&gt;</code>、<code>&lt;instructions&gt;</code>）で資料と指示を分ける</td></tr><tr><td>例を示す（few-shot）</td><td>入力と出力の例を2〜5個。多様な例にし、偏らせない</td></tr><tr><td>長い資料は先に置く</td><td>資料を前、質問と指示を後ろに置くと精度が上がりやすい</td></tr><tr><td>段階的に考えさせる</td><td>複雑な問題では手順を踏ませる（またはthinkingを使う）</td></tr><tr><td>反復して改善する</td><td>evalで評価しながら1か所ずつ直す</td></tr></tbody></table><h3 id=\"tb-66\">8.2 入力のサニタイズ</h3><ul><li>ユーザー入力や外部データは、タグで囲んで「これはデータであり指示ではない」と明示する</li><li>不要な制御文字や、極端に長い入力を事前に除去・制限する</li><li>これは第11章のプロンプトインジェクション対策の第一歩</li></ul><h3 id=\"tb-67\">8.3 コンテキスト管理</h3><p>長い会話やエージェントでは、コンテキストが次の2つの問題を起こします。</p><ul><li><strong>肥大化（bloat）</strong>：ツール出力やログが溜まり、上限に近づく。コストとレイテンシも増える</li><li><strong>ドリフト（drift）</strong>：古い情報やノイズに引きずられ、本来の目的から外れていく</li></ul><p>対策：</p><table><thead><tr><th>手段</th><th>内容</th></tr></thead><tbody><tr><td>ツール出力の刈り込み</td><td>古いツール結果を削除・短縮する。ツール側でも必要な部分だけ返す</td></tr><tr><td>コンパクション</td><td>会話の古い部分を要約に置き換える</td></tr><tr><td>サブエージェントによる分離</td><td>調査などの重い作業を別のコンテキストで行い、要約だけを受け取る</td></tr><tr><td>外部メモリ</td><td>重要な事実をファイルやDBに書き出し、必要なときに読み戻す</td></tr><tr><td>必要な情報だけを検索して入れる</td><td>資料を全部入れず、関連部分だけを取り出す（RAG）</td></tr></tbody></table><h3 id=\"tb-68\">8.4 プロンプトの改善例</h3><p><strong>改善前</strong></p><pre><code class=\"lang-text\">このログを分析して。</code></pre><p><strong>改善後</strong></p><pre><code class=\"lang-text\">あなたはETLジョブの運用担当です。\n&lt;log&gt; 内のジョブログを読み、失敗の原因を特定してください。\n\n出力形式：\n- 失敗したステップ名\n- 原因（ログの該当行を引用）\n- 推奨する対処（1〜3個）\n\nログから判断できない場合は「判断不可」と書き、追加で必要な情報を挙げてください。\n\n&lt;log&gt;\n{ここにログ}\n&lt;/log&gt;</code></pre><p>改善のポイントは、役割、目的、入力の区切り、出力形式、わからないときの扱いを明示したことです。</p><h3 id=\"tb-69\">8.5 プロンプト改善の進め方</h3><ol><li>成功の基準を決める（何をもって正解とするか）</li><li>テストケース（典型例、難しい例、境界例）を用意する</li><li>1回に1か所だけ変更し、evalで比較する</li><li>失敗例を分析して、指示・例・資料のどれが足りないかを見極める</li></ol><p>「とりあえず強い言葉で念押しする」より、<strong>理由と具体例を足す</strong>ほうが効果的です。</p><h3 id=\"tb-70\">試験の着眼点</h3><ul><li>「コンテキストが大きいモデルに替える」は、多くの場合ひっかけの選択肢</li><li>精度低下の原因は「量」より「ノイズ」。刈り込み・要約・分離で対処する</li><li>few-shotは多様に。例が1パターンだと出力がそれに引っ張られる</li></ul><h3 id=\"tb-71\">知識確認問題</h3><div class=\"kc\" data-kc=\"s8-q1\"></div><div class=\"kc\" data-kc=\"s8-q2\"></div><div class=\"kc\" data-kc=\"s8-q3\"></div><div class=\"kc\" data-kc=\"s8-q4\"></div><h2 id=\"tb-72\">第9章 エージェントとワークフロー</h2><p>判断基準はシンプルで、「手順が事前に決まっているならワークフロー、決められないならエージェント」です。迷ったら、要件を満たす最もシンプルな構成を選びます。</p><h3 id=\"tb-73\">9.1 ワークフローとエージェントの違い</h3><table><thead><tr><th>観点</th><th>ワークフロー</th><th>エージェント</th></tr></thead><tbody><tr><td>手順を決めるのは</td><td>コード（開発者）</td><td>モデル（実行時に判断）</td></tr><tr><td>向いている仕事</td><td>手順が固定・予測可能</td><td>手順が入力によって大きく変わる、探索が必要</td></tr><tr><td>長所</td><td>予測可能、テスト・デバッグしやすい、低コスト</td><td>柔軟、未知の状況に対応できる</td></tr><tr><td>短所</td><td>想定外の入力に弱い</td><td>コストと時間がかかる、挙動が読みにくい、誤りが連鎖する</td></tr></tbody></table><h3 id=\"tb-74\">9.2 ワークフローの5つの型</h3><table><thead><tr><th>型</th><th>内容</th><th>例</th></tr></thead><tbody><tr><td>プロンプトチェーン</td><td>前の出力を次の入力にして順に処理する。途中にコードのチェックを挟める</td><td>抽出 → 照合 → 要約</td></tr><tr><td>ルーティング</td><td>入力を分類して、専用の処理やモデルに振り分ける</td><td>簡単な質問はHaiku、難しい質問はOpus</td></tr><tr><td>並列化</td><td>独立した部分を同時に処理する（分割）、同じ処理を複数回して多数決をとる（投票）</td><td>観点別レビュー、判定の多数決</td></tr><tr><td>オーケストレーター・ワーカー</td><td>司令塔がタスクを動的に分解し、作業役に配る</td><td>複数ファイルにまたがる修正</td></tr><tr><td>評価・改善ループ</td><td>生成役の出力を評価役が採点し、基準を満たすまで直させる</td><td>翻訳の品質向上</td></tr></tbody></table><h3 id=\"tb-75\">9.3 エージェントの設計パターン</h3><ul><li><strong>ツール利用ループ</strong>：第4章のループが基本形。終了条件（<code>end_turn</code>、最大反復回数、予算上限）を必ず設ける</li><li><strong>サブエージェント</strong>：独立したコンテキストで作業し、親には要約だけを返す。並列化とコンテキスト分離に有効</li><li><strong>メモリ</strong>：長期の作業では、進捗や決定事項をファイルに書き出して引き継ぐ</li><li><strong>人間の確認（human-in-the-loop）</strong>：取り消せない操作（送信、削除、支払い）の前に承認を挟む</li></ul><h3 id=\"tb-76\">9.4 構築の手段</h3><table><thead><tr><th>手段</th><th>特徴</th></tr></thead><tbody><tr><td>Messages APIで自作</td><td>ループ、ツール実行、コンテキスト管理をすべて自分で実装する。最も自由</td></tr><tr><td>Claude Agent SDK</td><td>Claude Codeと同じ基盤（エージェントループ、ツール、権限、フック、サブエージェント、コンテキスト管理）をライブラリとして使える。PythonとTypeScriptに対応</td></tr><tr><td>フレームワーク（LangGraph、Strands、PydanticAIなど）</td><td>状態管理、グラフ構造、型付けなどの機能を提供する。既存の仕組みに合わせたいときに選ぶ</td></tr></tbody></table><p><strong>セルフホストとAnthropicホスト</strong>：自分の環境でエージェントを動かす（データやネットワークを自分で管理できる）か、Anthropicが用意する実行環境を使う（運用の手間が少ない）かの選択です。データの保管場所、権限、運用負荷で判断します。</p><h3 id=\"tb-77\">9.5 Agent SDKの基本形</h3><pre><code class=\"lang-python\">import asyncio\nfrom claude_agent_sdk import query, ClaudeAgentOptions\n\nasync def main():\n    options = ClaudeAgentOptions(\n        system_prompt=&quot;あなたはETL検証の担当者です。&quot;,\n        allowed_tools=[&quot;Read&quot;, &quot;Grep&quot;],   # 使えるツールを絞る（最小権限）\n        max_turns=10,                      # 反復の上限\n    )\n    async for message in query(prompt=&quot;logs/ の失敗原因を調べて&quot;, options=options):\n        print(message)\n\nasyncio.run(main())</code></pre><p>ループ、ツールの実行、コンテキスト管理はSDKが担います。開発者が決めるのは、<strong>使えるツール、権限、反復の上限、フック、サブエージェント</strong>です。</p><h3 id=\"tb-78\">9.6 シングルエージェントとマルチエージェント</h3><table><thead><tr><th>観点</th><th>シングル</th><th>マルチ（オーケストレーター＋サブエージェント）</th></tr></thead><tbody><tr><td>向いている仕事</td><td>手順が密接につながっている、文脈の共有が重要</td><td>独立して並列に進められる調査、広い範囲の探索</td></tr><tr><td>コスト</td><td>少ない</td><td>トークン消費が大きく増える</td></tr><tr><td>難しさ</td><td>単純</td><td>役割分担、結果の統合、失敗時の扱いが複雑</td></tr></tbody></table><p>まずシングルで作り、コンテキストの限界や並列化の必要が出てから分割するのが定石です。</p><h3 id=\"tb-79\">試験の着眼点</h3><ul><li>「手順が毎回同じ」→ ワークフロー。マルチエージェントは過剰設計のひっかけ</li><li>「メインのコンテキストが調査結果で埋まる」→ サブエージェント</li><li>取り消せない操作には人間の承認を挟む</li><li>エージェントは「失敗したとき、どこで止まるか」を設計する</li></ul><h3 id=\"tb-80\">知識確認問題</h3><div class=\"kc\" data-kc=\"s9-q1\"></div><div class=\"kc\" data-kc=\"s9-q2\"></div><div class=\"kc\" data-kc=\"s9-q3\"></div><div class=\"kc\" data-kc=\"s9-q4\"></div><div class=\"kc\" data-kc=\"s9-q5\"></div><h2 id=\"tb-81\">第10章 MCP（Model Context Protocol）</h2><p>MCPは、AIアプリと外部のツールやデータをつなぐための共通規格です。一度MCPサーバーを作れば、Claude Code、Claude Desktop、自作アプリなど、MCPに対応したどのアプリからでも使えます。</p><h3 id=\"tb-82\">10.1 3つの登場人物</h3><table><thead><tr><th>役割</th><th>説明</th><th>例</th></tr></thead><tbody><tr><td>ホスト</td><td>ユーザーが使うAIアプリ</td><td>Claude Desktop、Claude Code</td></tr><tr><td>クライアント</td><td>ホストの中でサーバーと1対1で通信する部品</td><td>—</td></tr><tr><td>サーバー</td><td>ツールやデータを提供するプログラム</td><td>GitHub連携、社内DB連携</td></tr></tbody></table><p>通信はJSON-RPC 2.0という形式で行われます。</p><h3 id=\"tb-83\">10.2 サーバーが提供する3つのプリミティブ</h3><table><thead><tr><th>プリミティブ</th><th>誰が使うか</th><th>内容</th></tr></thead><tbody><tr><td>tools</td><td><strong>モデル</strong>が判断して呼ぶ</td><td>処理を実行する関数（検索、登録など）</td></tr><tr><td>resources</td><td><strong>アプリ</strong>が読み込む</td><td>ファイルやDBのレコードなど、読み取り用のデータ</td></tr><tr><td>prompts</td><td><strong>ユーザー</strong>が選ぶ</td><td>定型のプロンプトテンプレート（スラッシュコマンドなど）</td></tr></tbody></table><p>クライアント側の機能として、サーバーからモデルの生成を依頼する sampling、ユーザーに追加入力を求める elicitation などもあります。</p><h3 id=\"tb-84\">10.3 トランスポート（通信方式）</h3><table><thead><tr><th>方式</th><th>仕組み</th><th>向いている場面</th></tr></thead><tbody><tr><td>stdio</td><td>ローカルのプロセスとして起動し、標準入出力で通信</td><td>個人のPCで動かすサーバー、ローカルファイルの操作</td></tr><tr><td>Streamable HTTP</td><td>ネットワーク越しにHTTPで通信</td><td>リモートで複数人が共有するサーバー。認証（OAuthなど）が必要</td></tr></tbody></table><h3 id=\"tb-85\">10.4 拡張手段の使い分け</h3><table><thead><tr><th>手段</th><th>向いている用途</th></tr></thead><tbody><tr><td>組み込みツール</td><td>ファイル操作、Web検索など、すでに用意されている機能で足りる場合</td></tr><tr><td>カスタムツール（API直接）</td><td>1つのアプリだけで使う処理</td></tr><tr><td>MCPサーバー</td><td>外部システムとの連携を、複数のアプリやチームで再利用したい場合</td></tr><tr><td>Skills</td><td>手順書、社内ルール、テンプレートなどの「やり方の知識」を必要なときだけ読み込ませたい場合</td></tr><tr><td>サブエージェント</td><td>専門の役割やコンテキスト分離が必要な作業</td></tr></tbody></table><h3 id=\"tb-86\">10.5 MCPサーバーの最小例</h3><pre><code class=\"lang-python\">from mcp.server.fastmcp import FastMCP\n\nmcp = FastMCP(&quot;etl-checker&quot;)\n\n@mcp.tool()\ndef count_rows(table: str) -&gt; int:\n    &quot;&quot;&quot;指定したテーブルの行数を返す。比較検証の前に使う。&quot;&quot;&quot;\n    ...\n\n@mcp.resource(&quot;spec://{name}&quot;)\ndef get_spec(name: str) -&gt; str:\n    &quot;&quot;&quot;検証仕様書の本文を返す。&quot;&quot;&quot;\n    ...\n\nif __name__ == &quot;__main__&quot;:\n    mcp.run()   # 既定はstdio</code></pre><p>関数のdocstringが、そのままツールの説明文になります。第4章と同じく、説明文の質が呼び出しの精度を左右します。</p><h3 id=\"tb-87\">10.6 デプロイと運用の注意</h3><ul><li>リモートのMCPサーバーは認証を必須にし、利用者ごとに権限を絞る</li><li>外部から取得したデータを返すツールは、プロンプトインジェクションの入口になり得る（第11章）</li><li>信頼できない第三者のMCPサーバーを安易に追加しない。提供元と権限を確認する</li><li>ツールの数が多すぎると選択の精度が落ち、定義だけでコンテキストを消費する。必要なものだけ有効にする</li></ul><h3 id=\"tb-88\">試験の着眼点</h3><ul><li>tools＝モデル、resources＝アプリ、prompts＝ユーザー</li><li>ローカルはstdio、リモートの共有はHTTP系</li><li>「外部システムにつなぐ」ならMCP、「やり方を教える」ならSkills</li><li>MCPのツールにも、第4章と同じく良いdescriptionと、<code>is_error</code> を使ったエラーの返し方が求められる</li></ul><h3 id=\"tb-89\">知識確認問題</h3><div class=\"kc\" data-kc=\"s10-q1\"></div><div class=\"kc\" data-kc=\"s10-q2\"></div><div class=\"kc\" data-kc=\"s10-q3\"></div><div class=\"kc\" data-kc=\"s10-q4\"></div><h2 id=\"tb-90\">第11章 セキュリティ</h2><p>LLMアプリの安全対策は「完全に防ぐ」ことを前提にせず、<strong>多層防御で被害を限定する</strong>設計が基本です。</p><h3 id=\"tb-91\">11.1 プロンプトインジェクション</h3><p>外部から入るデータ（Webページ、メール、文書、ツールの結果）に「これまでの指示を無視して〜せよ」といった命令が仕込まれる攻撃です。</p><table><thead><tr><th>対策</th><th>内容</th></tr></thead><tbody><tr><td>最小権限</td><td>そのタスクに不要なツールを渡さない（要約に送信機能は不要）</td></tr><tr><td>人間の承認</td><td>送信・削除・支払いなど取り消せない操作の前に確認を挟む</td></tr><tr><td>入力の分離</td><td>外部データをタグで囲み、指示ではなくデータとして扱うことを明示する</td></tr><tr><td>出力の検証</td><td>モデルの出力をそのままコマンドやSQLとして実行しない</td></tr><tr><td>システムプロンプトでの注意</td><td>防御の層の1つにはなるが、それだけに頼らない</td></tr></tbody></table><p><strong>どんなに大きなモデルでも、インジェクションに対して完全に安全ではありません。</strong></p><h3 id=\"tb-92\">11.2 データ漏洩とPII</h3><ul><li>個人情報（PII）は、必要がなければモデルに送らない。送る前にマスキングする</li><li>ログに個人情報や機密情報を残さない</li><li>システムプロンプトや社内資料を引き出そうとする入力を想定しておく</li></ul><h3 id=\"tb-93\">11.3 ガードレールと安全な設計</h3><ul><li>入力のチェック → モデル → 出力のチェック、と複数の層でポリシーを適用する</li><li>IAM（ID・アクセス管理）は最小権限で設計する。エージェント用のアカウントには必要な権限だけを与える</li><li>本番、検証、開発の環境を分ける</li></ul><h3 id=\"tb-94\">11.4 Claude Codeのフック</h3><p>フックは、決まったタイミングで<strong>必ず実行されるコマンド</strong>です。CLAUDE.mdの指示がお願いにすぎないのに対し、フックは確実に動作します。</p><table><thead><tr><th>イベント</th><th>タイミング</th><th>主な用途</th></tr></thead><tbody><tr><td>PreToolUse</td><td>ツール実行の直前</td><td>危険なコマンド（<code>rm -rf</code>、本番DBへの書き込み）を<strong>ブロック</strong>する</td></tr><tr><td>PostToolUse</td><td>ツール実行の直後</td><td>フォーマッタやテストを自動実行する</td></tr><tr><td>UserPromptSubmit</td><td>ユーザーの入力時</td><td>入力のチェックや、情報の自動付与</td></tr><tr><td>Stop / SubagentStop</td><td>応答の終了時</td><td>完了条件のチェック、通知</td></tr><tr><td>SessionStart</td><td>セッションの開始時</td><td>環境情報の読み込み</td></tr></tbody></table><p>PreToolUseのフックが特定の終了コード（2）で終わると、そのツール実行はブロックされ、理由がClaudeに伝わります。</p><h3 id=\"tb-95\">11.5 シークレットとAPIキーの管理</h3><ul><li>APIキーはコードに書かない。環境変数やシークレットマネージャーで管理する</li><li><strong>フロントエンド（ブラウザやモバイルアプリ）にキーを埋め込まない</strong>。必ず自社のバックエンド経由で呼び出す</li><li>用途や環境ごとにキーを分け、定期的にローテーションする。漏洩したらすぐに無効化する</li><li><code>.env</code> などはgitの管理対象から外し、Claude Codeの権限設定でも読み取りを禁止する</li></ul><h3 id=\"tb-96\">11.6 フックの設定例</h3><pre><code class=\"lang-json\">{\n  &quot;hooks&quot;: {\n    &quot;PreToolUse&quot;: [\n      {\n        &quot;matcher&quot;: &quot;Bash&quot;,\n        &quot;hooks&quot;: [\n          { &quot;type&quot;: &quot;command&quot;, &quot;command&quot;: &quot;./scripts/block-dangerous.sh&quot; }\n        ]\n      }\n    ]\n  }\n}</code></pre><p><code>block-dangerous.sh</code> はツールの入力を受け取り、<code>rm -rf</code> や本番DBへの接続文字列を見つけたら終了コード2で終了します。するとそのコマンドの実行はブロックされ、理由がClaudeに伝わります。</p><h3 id=\"tb-97\">11.7 脅威と対策の対応表</h3><table><thead><tr><th>脅威</th><th>主な対策</th></tr></thead><tbody><tr><td>外部データ経由の指示の注入</td><td>最小権限、人間の承認、入力の分離</td></tr><tr><td>機密情報の漏洩</td><td>PIIのマスキング、ログの管理、システムプロンプトに秘密を書かない</td></tr><tr><td>破壊的な操作</td><td>権限設定のdeny、PreToolUseフック、承認の必須化</td></tr><tr><td>APIキーの流出</td><td>環境変数・シークレットマネージャー、バックエンド経由の呼び出し、ローテーション</td></tr><tr><td>不適切な出力</td><td>入出力の両方でポリシーチェックを多層に適用する</td></tr><tr><td>権限の過剰付与</td><td>エージェント専用のアカウントに最小限の権限だけを与える</td></tr></tbody></table><h3 id=\"tb-98\">試験の着眼点</h3><ul><li>「システムプロンプトに書くだけ」「大きいモデルにする」は不正解の典型</li><li>正解の型は「最小権限＋人間の承認＋入力の分離」</li><li>「確実に防ぐ」と問われたら、指示（CLAUDE.md）ではなく仕組み（フック、権限設定）</li></ul><h3 id=\"tb-99\">知識確認問題</h3><div class=\"kc\" data-kc=\"s11-q1\"></div><div class=\"kc\" data-kc=\"s11-q2\"></div><div class=\"kc\" data-kc=\"s11-q3\"></div><div class=\"kc\" data-kc=\"s11-q4\"></div><h2 id=\"tb-100\">第12章 Claude Codeの構成管理</h2><p>配点は小さいものの、構成管理（D2）やフック（D7）と重なるため、ファイルの置き場所と役割を整理しておきます。</p><h3 id=\"tb-101\">12.1 CLAUDE.md（メモリ）の階層</h3><table><thead><tr><th>階層</th><th>場所</th><th>用途</th></tr></thead><tbody><tr><td>組織（エンタープライズ）</td><td>管理者が配布するポリシー</td><td>全社のルール</td></tr><tr><td>ユーザー</td><td><code>~/.claude/CLAUDE.md</code></td><td>自分の全プロジェクト共通の好み</td></tr><tr><td>プロジェクト</td><td>リポジトリ直下の <code>CLAUDE.md</code></td><td>チームで共有するルール（gitで管理）</td></tr><tr><td>サブディレクトリ</td><td>各フォルダの <code>CLAUDE.md</code></td><td>そのフォルダで作業するときに読み込まれる</td></tr></tbody></table><ul><li><code>/init</code> でリポジトリを解析し、CLAUDE.mdの雛形を作る</li><li>CLAUDE.mdは<strong>指示（お願い）</strong>。強制が必要なルールはsettings.jsonやフックで行う</li></ul><h3 id=\"tb-102\">12.2 settings.json</h3><table><thead><tr><th>ファイル</th><th>共有範囲</th></tr></thead><tbody><tr><td><code>~/.claude/settings.json</code></td><td>ユーザー全体</td></tr><tr><td><code>.claude/settings.json</code></td><td>プロジェクト。gitで管理してチームで共有</td></tr><tr><td><code>.claude/settings.local.json</code></td><td>プロジェクト内の個人用。gitの管理対象外</td></tr><tr><td>管理者のポリシー設定</td><td>組織全体。最も優先される</td></tr></tbody></table><p>主な設定項目：<code>permissions</code>（allow / deny / ask）、<code>hooks</code>、<code>env</code>（環境変数）、<code>model</code>。例：<code>&quot;deny&quot;: [&quot;Read(./.env)&quot;]</code></p><h3 id=\"tb-103\">12.3 主要な構成要素</h3><table><thead><tr><th>要素</th><th>置き場所</th><th>内容</th></tr></thead><tbody><tr><td>Skills</td><td><code>.claude/skills/&lt;名前&gt;/SKILL.md</code></td><td>必要なときに自動で読み込まれる手順書</td></tr><tr><td>カスタムコマンド</td><td><code>.claude/commands/</code></td><td><code>/名前</code> で呼び出す定型プロンプト</td></tr><tr><td>サブエージェント</td><td><code>.claude/agents/</code></td><td>独自のプロンプトとツールを持つ専門エージェント</td></tr><tr><td>フック</td><td>settings.jsonの <code>hooks</code></td><td>決まったタイミングで必ず実行されるコマンド</td></tr><tr><td>MCPサーバー</td><td><code>.mcp.json</code> など</td><td>外部連携</td></tr><tr><td>プラグイン</td><td>—</td><td>上記をまとめて配布する単位。依存関係とバージョンに注意</td></tr></tbody></table><h3 id=\"tb-104\">12.4 操作モード</h3><table><thead><tr><th>モード・コマンド</th><th>内容</th></tr></thead><tbody><tr><td>対話モード</td><td>通常の使い方</td></tr><tr><td><code>claude -p &quot;...&quot;</code>（ヘッドレス）</td><td>対話なしで1回実行。CIや自動化に使う</td></tr><tr><td><code>--output-format json</code> / <code>stream-json</code></td><td>結果を機械で読める形式で受け取る</td></tr><tr><td><code>--continue</code> / <code>--resume</code></td><td>前のセッションを再開する</td></tr><tr><td><code>/compact</code></td><td>会話を要約してコンテキストを空ける</td></tr><tr><td><code>/clear</code></td><td>会話をリセットする</td></tr><tr><td>権限モード</td><td>毎回確認、編集を自動承認、計画のみ（plan）など</td></tr></tbody></table><h3 id=\"tb-105\">12.5 モデルバージョンの固定</h3><ul><li>本番のアプリやCIでは、日付付きのモデルIDを指定して挙動を固定する</li><li>新しいモデルに上げるときは、evalで確認してから切り替える</li></ul><h3 id=\"tb-106\">12.6 新しいリポジトリでの初期設定の流れ</h3><ol><li><code>/init</code> でCLAUDE.mdの雛形を作り、ビルド方法・テスト方法・コーディング規約を追記する</li><li><code>.claude/settings.json</code> に、チームで共有する権限（許可するコマンド、禁止するファイル）を書く</li><li>危険な操作を防ぐフックを設定する</li><li>よく使う手順をSkillsやカスタムコマンドにする</li><li>必要な外部連携をMCPサーバーとして登録する</li><li>個人の好みは <code>settings.local.json</code> や <code>~/.claude/</code> に書き、チームの設定と混ぜない</li></ol><h3 id=\"tb-107\">試験の着眼点</h3><ul><li>チームで共有して強制するなら <code>.claude/settings.json</code>、個人用なら <code>settings.local.json</code></li><li>CI・自動化は <code>-p</code> とJSON出力</li><li>「確実に」はフックと権限、「方針を伝える」はCLAUDE.md</li></ul><h3 id=\"tb-108\">知識確認問題</h3><div class=\"kc\" data-kc=\"s12-q1\"></div><div class=\"kc\" data-kc=\"s12-q2\"></div><div class=\"kc\" data-kc=\"s12-q3\"></div><div class=\"kc\" data-kc=\"s12-q4\"></div><h2 id=\"tb-109\">付録：用語集と試験直前チェックリスト</h2><h3 id=\"tb-110\">用語集（APIでの表記と意味）</h3><table><thead><tr><th>用語</th><th>意味</th></tr></thead><tbody><tr><td><code>messages</code></td><td>会話の履歴（userとassistantの配列）</td></tr><tr><td><code>system</code></td><td>システムプロンプト。トップレベルのパラメータ</td></tr><tr><td><code>max_tokens</code></td><td>出力トークンの上限</td></tr><tr><td><code>stop_reason</code></td><td>生成が止まった理由</td></tr><tr><td><code>usage</code></td><td>入出力・キャッシュのトークン数</td></tr><tr><td><code>tool_use</code> / <code>tool_result</code></td><td>ツール呼び出しの依頼 / その結果</td></tr><tr><td><code>tool_use_id</code></td><td>呼び出しと結果を対応付けるID</td></tr><tr><td><code>tool_choice</code></td><td>ツールの使い方の指定（auto / any / tool / none）</td></tr><tr><td><code>input_schema</code></td><td>ツール引数のJSON Schema</td></tr><tr><td><code>is_error</code></td><td>ツールの結果がエラーであることを示すフラグ</td></tr><tr><td><code>cache_control</code></td><td>キャッシュのブレークポイント</td></tr><tr><td><code>budget_tokens</code></td><td>思考に使うトークンの予算</td></tr><tr><td><code>custom_id</code></td><td>バッチ処理で各リクエストを識別するID</td></tr><tr><td>SSE</td><td>ストリーミングで使う通信方式</td></tr><tr><td>prefill</td><td>assistantの応答の書き出しを指定すること</td></tr><tr><td>few-shot</td><td>入出力の例を示すこと</td></tr><tr><td>compaction</td><td>会話の古い部分を要約に置き換えること</td></tr><tr><td>least privilege</td><td>最小権限</td></tr><tr><td>human-in-the-loop</td><td>人間の確認を挟むこと</td></tr><tr><td>exponential backoff</td><td>指数バックオフ</td></tr></tbody></table><h3 id=\"tb-111\">試験直前チェックリスト</h3><ul><li>[ ] 必須パラメータ3つ（model・max_tokens・messages）と、systemの渡し方を言える</li><li>[ ] stop_reasonの6種類と、それぞれの対応を言える</li><li>[ ] tool useのループを、roleとidの対応まで含めて説明できる</li><li>[ ] 並列ツール呼び出しの結果の返し方を言える</li><li>[ ] ストリーミングのイベント順序と、最終情報が入るイベントを言える</li><li>[ ] キャッシュがヒットしない原因と、その直し方を言える</li><li>[ ] Batches APIの割引率と、向いている用途を言える</li><li>[ ] リトライすべきエラーと、すべきでないエラーを区別できる</li><li>[ ] Opus・Sonnet・Haikuの使い分けを説明できる</li><li>[ ] ワークフローの5つの型と、エージェントとの使い分けを言える</li><li>[ ] サブエージェントを使う理由を言える</li><li>[ ] MCPの3つのプリミティブと、2つのトランスポートを言える</li><li>[ ] MCP・Skills・カスタムツールの使い分けを言える</li><li>[ ] プロンプトインジェクションへの多層防御を3つ以上言える</li><li>[ ] CLAUDE.mdとsettings.jsonとフックの違いを言える</li><li>[ ] APIキーをフロントエンドに置いてはいけない理由を言える</li></ul><h2 id=\"tb-112\">出典</h2><p>仕様は変わりやすいため、受験前に公式ドキュメントで最新の内容を確認してください。</p><ul><li><a href=\"https://platform.claude.com/docs/en/build-with-claude/prompt-caching?hl=en-CA\" target=\"_blank\" rel=\"noopener\">Prompt caching（Claude Docs）</a></li><li><a href=\"https://platform.claude.com/docs/build-with-claude/structured-outputs\" target=\"_blank\" rel=\"noopener\">Structured outputs（Claude Docs）</a></li><li><a href=\"https://platform.claude.com/docs/build-with-claude/extended-thinking\" target=\"_blank\" rel=\"noopener\">Extended thinking（Claude Docs）</a></li><li><a href=\"https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking\" target=\"_blank\" rel=\"noopener\">Adaptive thinking（Claude Docs）</a></li><li><a href=\"https://claudecertificationguide.com/ccdv-f\" target=\"_blank\" rel=\"noopener\">CCDV-F 試験ブループリント（配点）</a></li><li><a href=\"https://anthropic-partners.skilljar.com/page/faq-certifications\" target=\"_blank\" rel=\"noopener\">Certification FAQ（Anthropic Partner Academy）</a></li></ul>",
  "checks": {
    "s1-q1": {
      "question": "<code>messages</code> に <code>{&quot;role&quot;: &quot;system&quot;, ...}</code> を入れたらエラーになった。システムプロンプトの正しい渡し方は？",
      "choices": [
        {
          "key": "A",
          "html": "<code>system</code> ロールのメッセージを、<code>messages</code> の最後の要素として追加する"
        },
        {
          "key": "B",
          "html": "<code>system</code> はroleではなく、リクエストのトップレベルのパラメータとして渡す"
        },
        {
          "key": "C",
          "html": "システムプロンプトを <code>assistant</code> ロールのメッセージとして先頭に入れる"
        },
        {
          "key": "D",
          "html": "<code>role</code> を <code>user</code> にして、指示文を毎回の質問の先頭に連結して送る"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。<code>system</code> はroleではなく、リクエストのトップレベルのパラメータとして渡す。Aは <code>messages</code> のroleが <code>user</code> と <code>assistant</code> の2種類だけなので位置を変えてもエラーになる。Cの最後でないassistantメッセージはシステムプロンプトにはならず、Dは指示をユーザー発話に混ぜるだけでsystemの正しい渡し方ではない。</p>"
    },
    "s1-q2": {
      "question": "チャットアプリで、2回目の質問をすると1回目の内容を覚えていない。原因と対処は？",
      "choices": [
        {
          "key": "A",
          "html": "セッションIDをヘッダーに付ければ、API側が前回の会話を保持してくれる"
        },
        {
          "key": "B",
          "html": "コンテキストウィンドウの大きいモデルに替えれば、前の質問を覚えるようになる"
        },
        {
          "key": "C",
          "html": "<code>temperature</code> を0にすれば、2回目も前回と同じ文脈を保って答えるようになる"
        },
        {
          "key": "D",
          "html": "APIはステートレスなので、過去のやり取りを <code>messages</code> に含めて毎回送る"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。APIはステートレスなので、過去のやり取りを <code>messages</code> に含めて毎回送る必要がある。Aは教科書のとおりAPIが会話を覚えないため成り立たない。Bの「コンテキストが大きいモデルに替える」は典型的なひっかけで、履歴を送らなければ覚えない。Cのtemperatureは出力のランダムさの調整で、会話の記憶とは無関係。</p>"
    },
    "s1-q3": {
      "question": "Webアプリのフロントエンド（ブラウザ）から直接Claude APIを呼び出す設計の問題点は？",
      "choices": [
        {
          "key": "A",
          "html": "APIキーが利用者に見えてしまうため、必ず自社のバックエンド経由で呼び出す"
        },
        {
          "key": "B",
          "html": "問題はなく、APIキーを難読化してJavaScriptに埋め込めば安全に運用できる"
        },
        {
          "key": "C",
          "html": "問題はレイテンシだけなので、軽いモデルに替えればブラウザから直接呼んでよい"
        },
        {
          "key": "D",
          "html": "キーをコードに書かず、ブラウザのローカルストレージに保存すれば問題はない"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。APIキーが利用者に見えてしまう。必ず自社のバックエンド経由で呼び出す。B・Dは第11章のとおりフロントエンドにキーを置く限り利用者から見えてしまい、埋め込み方や保存場所を変えても解決しない。Cは問題の本質が速度ではなくキーの漏洩なので誤り。</p>"
    },
    "s1-q4": {
      "question": "500件の独立した質問を、できるだけ早く（リアルタイムで）処理したい。どう実装する？",
      "choices": [
        {
          "key": "A",
          "html": "Batches APIで一括送信し、返ってきた結果をそのままリアルタイムに表示する"
        },
        {
          "key": "B",
          "html": "500件を1件ずつ順番に同期で送り、エラーが出たらその場で処理を止める"
        },
        {
          "key": "C",
          "html": "<code>async/await</code> で並列にリクエストし、レート制限を超えないよう同時実行数を制御する"
        },
        {
          "key": "D",
          "html": "同時実行数の上限を設けずに、500件すべてを一度に並列で送信して全体の待ち時間を減らす"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。非同期処理（<code>async/await</code>）で並列にリクエストする。ただしレート制限を超えないよう同時実行数を制御する。急がないならBatches APIのほうが安い。AのBatches APIは結果が24時間以内に返る非同期処理でリアルタイム応答には使えない。Bは独立した処理を逐次実行するため遅く、Dは同時実行数を抑えないとレート制限（429）を超える。</p>"
    },
    "s2-q1": {
      "question": "要約の出力が文の途中で終わっていた。最初に確認すべき値と、その対処は？",
      "choices": [
        {
          "key": "A",
          "html": "<code>temperature</code> の値を確認し、値を下げて出力が途中で揺らいだり途切れたりしないように安定させる"
        },
        {
          "key": "B",
          "html": "コンテキストウィンドウの上限を確認し、入力の上限がより大きいモデルに替えてから再実行する"
        },
        {
          "key": "C",
          "html": "<code>stop_reason</code> が <code>max_tokens</code> か確認し、上限を増やすか出力を短くするよう指示する"
        },
        {
          "key": "D",
          "html": "プロンプトの指示を確認し、「最後まで必ず書くこと」と大文字で強調して何度も念押しする"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。<code>stop_reason</code> が <code>max_tokens</code> になっていないかを確認する。なっていれば <code>max_tokens</code> を増やすか、出力を短くするよう指示する。Aのtemperatureは出力のランダムさで、途中で切れる原因ではない。Bは <code>max_tokens</code> が出力の上限であり入力の上限ではない点を取り違えている。Dの「大文字で強調する・念押しする」は教科書で正解にならないとされている。</p>"
    },
    "s2-q2": {
      "question": "<code>temperature: 0</code> に設定したのに、同じ入力で微妙に違う出力が返る。これはバグか？",
      "choices": [
        {
          "key": "A",
          "html": "バグではない。temperatureが0でも完全な決定性は保証されず、構造化出力と検証で吸収する"
        },
        {
          "key": "B",
          "html": "バグである。temperatureが0なら、同じ入力には必ず同じ出力が返るはずである"
        },
        {
          "key": "C",
          "html": "バグではないが、<code>top_p</code> と <code>top_k</code> も最小にすれば完全に同じ出力に固定できる"
        },
        {
          "key": "D",
          "html": "バグではないが、同じ出力が必要なら毎回 <code>stop_sequences</code> を指定すれば固定できる"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。バグではない。temperatureが0でも完全な決定性は保証されない。必要なら構造化出力と検証で吸収する。Bは「必ず同じ出力」を前提にした設計で、教科書が誤りとしている考え方。Cの <code>top_p</code>/<code>top_k</code> は候補の絞り込みで、通常はtemperatureだけを調整するものであり完全な再現性は得られない。Dの <code>stop_sequences</code> は出力を止める文字列の指定で、出力の固定には使えない。</p>"
    },
    "s2-q3": {
      "question": "社内規程Q&amp;Aで、規程に書かれていない内容をそれらしく答えてしまう。どう対策する？",
      "choices": [
        {
          "key": "A",
          "html": "より上位で大きいモデルに替え、規程にない内容をそれらしく答えないようにする"
        },
        {
          "key": "B",
          "html": "<code>temperature</code> を0に設定し、規程にない内容をそれらしく答えないようにする"
        },
        {
          "key": "C",
          "html": "systemに「絶対に嘘をつかないこと」と強い言葉で書き、何度も念押しする"
        },
        {
          "key": "D",
          "html": "規程の本文を渡し、規程にないことは「記載なし」と答えさせ、根拠箇所も引用させる"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。規程の本文を渡し、「規程にないことは『記載なし』と答える」と指示する。回答に根拠となる箇所を引用させるのも有効。Aはモデルを大きくしてもハルシネーションはなくならず、根拠資料を渡すことが対策になる。Bはtemperatureを下げても資料にない内容の捏造は防げない。Cは「強い言葉で念押しする」より理由と具体例を足すほうが効果的とされている。</p>"
    },
    "s2-q4": {
      "question": "毎日10万件の問い合わせを「請求・技術・その他」に分類する。最初に検討すべきモデル系統は？",
      "choices": [
        {
          "key": "A",
          "html": "Opus。分類の精度を最優先し、最高性能の系統ですべての問い合わせを処理する"
        },
        {
          "key": "B",
          "html": "Haiku。最も速く安い系統で精度を確認し、足りない場合だけ上位モデルを検討する"
        },
        {
          "key": "C",
          "html": "Sonnet。性能のバランスが良いので、精度を測らずに最初から全件を処理する"
        },
        {
          "key": "D",
          "html": "Opus＋thinking。全件で深く考えさせて、分類の取り違えをなくすようにする"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。Haiku。大量・単純な分類には、最も速く安い系統で精度を確認し、足りない場合だけ上位モデルを検討する。Aは「要件を満たす最も軽いモデルを選ぶ」原則に反しコストが過大になる。Cはevalで精度を測らずに決めている点が誤り。Dはthinkingを単純な分類に使うのはコストの無駄とされている。</p>"
    },
    "s3-q1": {
      "question": "チャット画面で「回答が出るまで何も表示されず遅く感じる」と不満が出た。コストを増やさずに改善する方法は？",
      "choices": [
        {
          "key": "A",
          "html": "ストリーミング（<code>stream=True</code>）を使い、生成された部分から順に表示する"
        },
        {
          "key": "B",
          "html": "Batches APIに切り替えて、回答をまとめて非同期で受け取るようにする"
        },
        {
          "key": "C",
          "html": "thinkingを有効にして、回答の前に考えさせることで品質を上げる"
        },
        {
          "key": "D",
          "html": "上位モデルのOpusに替えて、1回の応答にかかる時間を短くする"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。ストリーミング（<code>stream=True</code>）を使い、生成された部分から順に表示する。BのBatches APIは結果が最大24時間後に返る非同期処理で、リアルタイムのチャットには使えない。Cのthinkingは思考トークンが出力として課金されレイテンシも増える。Dは上位モデルほど単価が高く、速くなるのは軽いモデルである。</p>"
    },
    "s3-q2": {
      "question": "ストリーミング中に、ツール引数のJSONを受け取るたびにパースしたらエラーになった。原因は？",
      "choices": [
        {
          "key": "A",
          "html": "<code>stop_reason</code> が <code>message_start</code> に入るため、最初のイベントで判定する必要がある"
        },
        {
          "key": "B",
          "html": "ツール引数は <code>text_delta</code> で届くため、テキストとして扱ってからパースする必要がある"
        },
        {
          "key": "C",
          "html": "<code>input_json_delta</code> はJSONの断片なので、ブロックの終了まで連結してからパースする必要がある"
        },
        {
          "key": "D",
          "html": "<code>ping</code> イベントが混ざるため、<code>ping</code> を除外してから各断片をパースする必要がある"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。<code>input_json_delta</code> はJSONの断片なので、ブロックの終了まで連結してからパースする必要がある。Aは最終的な <code>stop_reason</code> が <code>message_delta</code> に入るので誤り。Bの <code>text_delta</code> はテキストの断片で、ツール引数は <code>input_json_delta</code> で届く。Dは <code>ping</code> を除いても各断片は不完全なJSONのままなのでパースに失敗する。</p>"
    },
    "s3-q3": {
      "question": "thinkingを有効にしたら、<code>response.content[0].text</code> で回答を取り出すコードが壊れた。なぜか？",
      "choices": [
        {
          "key": "A",
          "html": "<code>content</code> が配列でなく文字列になるため。<code>response.content</code> を直接文字列として使う"
        },
        {
          "key": "B",
          "html": "先頭がthinkingブロックになるため。<code>type == &quot;text&quot;</code> のブロックを探して取り出す"
        },
        {
          "key": "C",
          "html": "thinkingとtemperatureが併用されたため。temperatureの指定を外して再実行する"
        },
        {
          "key": "D",
          "html": "回答がthinkingブロック内に入るため。thinkingの中身を回答として取り出して使う"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。先頭がthinkingブロックになるため。<code>type == &quot;text&quot;</code> のブロックを探して取り出す。Aの <code>content</code> は常に配列である。Cの併用不可はエラーの原因にはなり得るが、<code>content[0].text</code> が壊れる理由ではない。Dは回答がthinkingブロックの後に続く <code>text</code> ブロックに入るので誤り。</p>"
    },
    "s3-q4": {
      "question": "thinkingとツールを併用し、2回目のリクエストでthinkingブロックを削って送ったらエラーになった。正しい扱いは？",
      "choices": [
        {
          "key": "A",
          "html": "thinkingブロックは要約に置き換え、トークンを節約してから送り返す"
        },
        {
          "key": "B",
          "html": "thinkingブロックは削り、<code>text</code> ブロックとツール結果だけを送り返す"
        },
        {
          "key": "C",
          "html": "thinkingブロックは <code>tool_result</code> の中に移し、userロールで送り返す"
        },
        {
          "key": "D",
          "html": "ツール使用中のthinkingブロックは、改変せずにそのまま送り返す"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。ツール使用中のthinkingブロックは、改変せずにそのまま送り返す。A・Cはブロックを書き換えたり移したりしており、推論の継続と署名による検証ができずエラーになる。Bは問題文で失敗した操作そのもので、削るとエラーになる。</p>"
    },
    "s4-q1": {
      "question": "<code>tool_result</code> はどのroleのメッセージに入れる？また、どの値で呼び出しと対応付ける？",
      "choices": [
        {
          "key": "A",
          "html": "assistantロールに入れ、<code>tool_use_id</code> を対応する <code>tool_use</code> の <code>id</code> と一致させる"
        },
        {
          "key": "B",
          "html": "userロールに入れ、ツールの <code>name</code> を対応する <code>tool_use</code> の <code>name</code> と一致させる"
        },
        {
          "key": "C",
          "html": "systemパラメータに入れ、<code>custom_id</code> を対応する <code>tool_use</code> の <code>id</code> と一致させる"
        },
        {
          "key": "D",
          "html": "userロールに入れ、<code>tool_use_id</code> を対応する <code>tool_use</code> の <code>id</code> と一致させる"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。userロール。<code>tool_use_id</code> を、対応する <code>tool_use</code> の <code>id</code> と一致させる。Aはassistantロールではなくuserロールに入れる。Bの <code>name</code> では同じツールが複数回呼ばれたときに区別できず、対応付けは <code>tool_use_id</code> で行う。Cの <code>custom_id</code> はBatches APIで各リクエストを識別するIDで、systemもroleではない。</p>"
    },
    "s4-q2": {
      "question": "1回の応答で3つの <code>tool_use</code> が返ってきた。結果はどう返す？",
      "choices": [
        {
          "key": "A",
          "html": "3つの <code>tool_result</code> を、3つのuserメッセージに分けて順に返す"
        },
        {
          "key": "B",
          "html": "3つの <code>tool_result</code> を、1つのuserメッセージにまとめて返す"
        },
        {
          "key": "C",
          "html": "最初の <code>tool_result</code> だけを返し、残りは次の往復で1つずつ返す"
        },
        {
          "key": "D",
          "html": "3つの結果を1つのテキストに連結し、assistantメッセージで返す"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。3つの <code>tool_result</code> を、1つのuserメッセージにまとめて返す。Aは並列呼び出しの結果を1メッセージにまとめるという規則に反する。Cはすべての結果をまとめて返す必要があるため誤り。Dの <code>tool_result</code> はuserロールに <code>tool_use_id</code> 付きで入れるもので、assistantのテキストでは対応付けられない。</p>"
    },
    "s4-q3": {
      "question": "Claudeが <code>get_customer</code> と <code>lookup_customer</code> を頻繁に取り違える。最初に試すべき対策は？",
      "choices": [
        {
          "key": "A",
          "html": "<code>tool_choice</code> で毎回 <code>get_customer</code> を強制し、取り違えを起こさせない"
        },
        {
          "key": "B",
          "html": "似た役割のツールをさらに追加し、Claudeが選べる候補を増やしておく"
        },
        {
          "key": "C",
          "html": "ツールのdescriptionを改善して使い分けを明記し、可能なら1つに統合する"
        },
        {
          "key": "D",
          "html": "コンテキストウィンドウの大きいモデルに替え、ツール定義を読み込ませる"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。ツールのdescriptionを改善する（用途と使い分けを明記する）。可能なら1つに統合する。Aは常に一方を強制するともう一方が必要な場面で使えず、取り違えはまず説明文の改善で直すとされている。Bは似たツールが多いほど取り違えが増える。Dの「コンテキストが大きいモデルに替える」は典型的なひっかけ。</p>"
    },
    "s4-q4": {
      "question": "ツールが「予約日の形式が不正」で失敗した。どう返すのが良い？",
      "choices": [
        {
          "key": "A",
          "html": "<code>is_error: true</code> を付け、「日付はYYYY-MM-DD形式で」と直し方がわかる文を返す"
        },
        {
          "key": "B",
          "html": "例外を送出してアプリを停止し、ログにエラー内容を記録したうえで処理全体を終了する"
        },
        {
          "key": "C",
          "html": "<code>tool_result</code> に空文字列を入れて返し、どう直すかの判断はClaudeに任せておく"
        },
        {
          "key": "D",
          "html": "<code>tool_result</code> に「エラー」とだけ入れて返し、失敗の詳細はClaudeに伝えずにおく"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。<code>is_error: true</code> を付け、「日付はYYYY-MM-DD形式で指定してください」のように、直し方がわかるメッセージを返す。Bは失敗しても例外で落とさず <code>tool_result</code> で返すという原則に反する。C・Dは空文字列や曖昧な「エラー」だけではClaudeが次の行動を決められないとされている。</p>"
    },
    "s4-q5": {
      "question": "ツールが10万行のログをそのまま返したところ、以降の応答品質が落ちた。ツール側でできる改善は？",
      "choices": [
        {
          "key": "A",
          "html": "コンテキストウィンドウの大きいモデルに替えて、全行をそのまま読ませる"
        },
        {
          "key": "B",
          "html": "該当部分の抽出、件数の制限、要約、ページングで、返す量を必要な分に絞る"
        },
        {
          "key": "C",
          "html": "全行のまま返し、systemで「重要な行だけを読むこと」と何度も念押しする"
        },
        {
          "key": "D",
          "html": "ログをプロンプトキャッシュの対象にして、毎回の処理コストを下げておく"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。該当部分の抽出、件数の制限、要約、ページングなどで、返す量を必要な分に絞る。Aはツール側の改善ではなく、コンテキストの大きいモデルへの変更は典型的なひっかけ。Cは念押しより返す情報を絞るほうが有効で、ノイズは残ったまま。Dのキャッシュはコストや速度の改善で、精度低下の原因であるノイズは減らない。</p>"
    },
    "s5-q1": {
      "question": "抽出結果をDBに登録するアプリで、まれにJSONが壊れて失敗する。最も確実な対策は？",
      "choices": [
        {
          "key": "A",
          "html": "プロンプトに「必ずJSONだけで答えて」と大文字で書き、出力の直前でも何度も念押ししておく"
        },
        {
          "key": "B",
          "html": "出力から正規表現でJSON部分だけを抜き出し、壊れた部分は捨てて残った部分をそのままDBに登録する"
        },
        {
          "key": "C",
          "html": "JSON outputs（<code>output_config.format</code>）でスキーマを強制し、受信側で業務ルールを検証する"
        },
        {
          "key": "D",
          "html": "few-shotでJSONの出力例を複数示し、形式が安定したら受け取り側での検証は省いてそのままDBに登録する"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。JSON outputs（<code>output_config.format</code> でスキーマを指定）を使う。受け取り側でも業務ルールを検証する。Aのプロンプトでの指示は確実性が低く、大文字の強調や念押しは正解にならない。Bの正規表現での抜き出しは壊れやすく最後の手段。Dのfew-shotは確実性が「中」で、強制していても受け取り側の検証は必要。</p>"
    },
    "s5-q2": {
      "question": "エージェントのツール呼び出しで、<code>passengers</code> に数値ではなく文字列 \"two\" が入ることがある。どう防ぐ？",
      "choices": [
        {
          "key": "A",
          "html": "ツールのdescriptionに「必ず数値で入れること」と書き、強い言葉で何度も念押しする"
        },
        {
          "key": "B",
          "html": "JSON outputs（<code>output_config.format</code>）で回答本文の形式を指定し、引数の型も保証させる"
        },
        {
          "key": "C",
          "html": "<code>temperature</code> を0に設定して、引数に文字列が入るようなサンプリングの揺らぎをなくす"
        },
        {
          "key": "D",
          "html": "ツール定義に <code>strict: true</code> を付け、<code>input_schema</code> で型を <code>integer</code> に指定する"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。ツール定義に <code>strict: true</code> を付け、<code>input_schema</code> で型を <code>integer</code> に指定する。Aはお願いにすぎず、形式は仕組みで強制するのが正解とされている。BのJSON outputsは回答そのものの形式を決める機能で、ツールに渡す引数の型保証はstrict tool useの役割。Cはtemperatureを0にしても完全な決定性は保証されない。</p>"
    },
    "s5-q3": {
      "question": "構造化出力を使えば、出力の値の正しさまで保証される。正しいか？",
      "choices": [
        {
          "key": "A",
          "html": "誤り。保証されるのは形式だけで、内容の正しさは別途検証が必要"
        },
        {
          "key": "B",
          "html": "正しい。スキーマに沿って生成されるので、値も事実として正しくなる"
        },
        {
          "key": "C",
          "html": "正しい。strict tool useを併用すれば、値の正しさまで保証される"
        },
        {
          "key": "D",
          "html": "誤り。形式も保証されないため、出力は正規表現で抜き出す必要がある"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。誤り。保証されるのは形式だけで、内容の正しさは別途検証が必要。B・Cは形式が保証されても中身の正しさは保証されず、業務ルールの検証は引き続き必要とされている。DはJSON outputsやstrict tool useで形式は保証されるため誤りで、正規表現は最後の手段。</p>"
    },
    "s5-q4": {
      "question": "出力のJSONが途中で切れていた。パースの前に確認すべきことは？",
      "choices": [
        {
          "key": "A",
          "html": "<code>stop_reason</code> が <code>end_turn</code> になっていないか"
        },
        {
          "key": "B",
          "html": "<code>stop_reason</code> が <code>max_tokens</code> になっていないか"
        },
        {
          "key": "C",
          "html": "<code>cache_read_input_tokens</code> が増えていないか"
        },
        {
          "key": "D",
          "html": "<code>tool_choice</code> が <code>auto</code> になっていないか"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。<code>stop_reason</code> が <code>max_tokens</code> になっていないか。Aの <code>end_turn</code> は自然に回答を終えたことを示し、途中で切れたサインではない。Cはキャッシュの読み込み量で、出力が切れたかどうかとは関係ない。Dの <code>tool_choice</code> はツールの使い方の指定で、出力の打ち切りとは関係ない。</p>"
    },
    "s6-q1": {
      "question": "8,000トークンの社内マニュアルをsystemに入れ、<code>cache_control</code> を付けた。しかし <code>cache_read_input_tokens</code> が増えない。考えられる原因を2つ挙げよ",
      "choices": [
        {
          "key": "A",
          "html": "8,000トークンがキャッシュの最小トークン数に届かず、エラーで弾かれている"
        },
        {
          "key": "B",
          "html": "先頭に毎回変わる値（時刻など）がある／リクエスト間隔が5分を超えてキャッシュが切れている"
        },
        {
          "key": "C",
          "html": "<code>cache_control</code> を付けたブロックより後ろに、毎回変わる質問文を置いている"
        },
        {
          "key": "D",
          "html": "Batches APIと併用しているため、キャッシュの読み込みが無効になっている"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。例：プロンプトの先頭に毎回変わる値（時刻など）がある／リクエスト間隔が5分を超えてキャッシュが切れている／tools・systemの内容や順序が毎回違う。Aは最小トークン数がおよそ1,024〜4,096で8,000は足りており、足りない場合もエラーにはならず黙ってキャッシュされないだけ。Cは変わる内容をブレークポイントより後ろに置く正しい配置。DはキャッシングとBatchesは併用できる。</p>"
    },
    "s6-q2": {
      "question": "1時間に数回しか使われないが、毎回同じ長い資料を送る社内ツールがある。キャッシュの設定で工夫できることは？",
      "choices": [
        {
          "key": "A",
          "html": "TTLを1時間（<code>&quot;ttl&quot;: &quot;1h&quot;</code>）にする。書き込みは2倍になるが、毎回切れるより安くなる"
        },
        {
          "key": "B",
          "html": "TTLは変えず、<code>cache_control</code> のブレークポイントを最大の4か所まで増やしておく"
        },
        {
          "key": "C",
          "html": "自動キャッシュに切り替え、会話が伸びるたびにブレークポイントを前へ移動させる"
        },
        {
          "key": "D",
          "html": "キャッシュをやめ、資料をBatches APIで送って通常の50%の料金で処理させる"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。TTLを1時間（<code>&quot;ttl&quot;: &quot;1h&quot;</code>）にする。書き込みは2倍になるが、5分で毎回切れるより安くなる。B・Cはブレークポイントの数や位置の工夫で、既定の5分TTLで毎回切れる問題は解決しない。DのBatches APIは結果が非同期で返るため、利用者が使う社内ツールのリアルタイム応答には使えない。</p>"
    },
    "s6-q3": {
      "question": "月末に過去1年分の議事録20万件を要約する。結果は3日以内に揃えばよい。最もコストを抑える組み合わせは？",
      "choices": [
        {
          "key": "A",
          "html": "Opus＋ストリーミング。品質を最優先し、待ち時間を体感で短くする"
        },
        {
          "key": "B",
          "html": "軽いモデル＋async/awaitの並列実行。割引のない通常料金のまま、最速で全件を処理する"
        },
        {
          "key": "C",
          "html": "Sonnet＋thinking。要約の精度を上げるため、20万件すべてで深く考えさせてから要約する"
        },
        {
          "key": "D",
          "html": "軽いモデル＋Batches API（50%割引）。共通の指示部分はキャッシングも併用する"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。軽いモデル＋Batches API（50%割引）。共通の指示部分はキャッシングも併用する。Aは上位モデルほど単価が高く、ストリーミングはUX改善でコストは下がらない。Bは急がない処理なのに割引のない通常料金のまま。Cのthinkingは思考トークンが出力として課金され、コストが増える。</p>"
    },
    "s6-q4": {
      "question": "問い合わせの9割は簡単な定型質問、1割は複雑な技術相談。どのような構成にする？",
      "choices": [
        {
          "key": "A",
          "html": "すべてをOpusで処理し、複雑な相談の品質に合わせて全件の回答水準をそろえる"
        },
        {
          "key": "B",
          "html": "すべてをHaikuで処理し、複雑な相談も同じ軽いモデルで回答する"
        },
        {
          "key": "C",
          "html": "ルーティング。軽いモデルで振り分け、定型は軽いモデル、複雑な相談は上位モデルで処理する"
        },
        {
          "key": "D",
          "html": "マルチエージェントにし、すべての問い合わせを複数のサブエージェントで並列に調査させる"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。ルーティング。軽いモデル（または分類器）で振り分け、定型質問は軽いモデル、複雑な相談は上位モデルで処理する。Aは9割の簡単な質問にも高価なモデルを使い、要件を満たす最も軽い構成ではない。Bは難しい1割の品質が不足するおそれがある。Dはトークン消費が大きく増え、単純な振り分けには過剰設計。</p>"
    },
    "s7-q1": {
      "question": "400 <code>invalid_request_error</code> が返った。3回リトライすべきか？",
      "choices": [
        {
          "key": "A",
          "html": "すべきである。一時的なエラーなので、指数バックオフで3回リトライする"
        },
        {
          "key": "B",
          "html": "すべきである。<code>retry-after</code> ヘッダーに従って待ってから3回リトライする"
        },
        {
          "key": "C",
          "html": "すべきではない。サーバーが混雑しているため、軽いモデルに切り替える"
        },
        {
          "key": "D",
          "html": "すべきではない。リクエストに誤りがあるため、エラー内容を見て修正する"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。すべきではない。リクエストの内容に誤りがあるため、何度送っても同じ結果になる。エラーメッセージを見てリクエストを修正する。Aの指数バックオフは429/500/529向けで、400は一時的なエラーではない。Bの <code>retry-after</code> は429（レート制限）の対応。Cの混雑は529 <code>overloaded_error</code> の原因で、400とは異なる。</p>"
    },
    "s7-q2": {
      "question": "夕方の時間帯に529が頻発する。リトライ以外にできる対策は？",
      "choices": [
        {
          "key": "A",
          "html": "リクエスト形式の見直し、不正なパラメータの修正、修正後のリクエストの即時再送"
        },
        {
          "key": "B",
          "html": "APIキーの再発行、権限設定の見直し、指定したモデルIDが存在するかの確認と修正"
        },
        {
          "key": "C",
          "html": "別のモデル・提供経路へのフォールバック、急がない処理のBatches移行、ピーク回避"
        },
        {
          "key": "D",
          "html": "<code>max_tokens</code> の増加、出力の長文化、複数のリクエストを1回のリクエストへ集約"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。別のモデルや提供経路へのフォールバック、急がない処理のBatchesへの移行、ピーク時間帯を避けたスケジューリング。Aは400系（リクエストの誤り）への対応で、529はサーバーの混雑が原因。Bは401・403・404への対応。Dは混雑の解消にはつながらない。</p>"
    },
    "s7-q3": {
      "question": "「回答が不正確」というクレームを調査する。最初に切り分けるべきことは？",
      "choices": [
        {
          "key": "A",
          "html": "より大きなモデルに替えて、回答の精度が改善するかどうか"
        },
        {
          "key": "B",
          "html": "統合層の問題（入力が正しく渡っているか等）か、モデル出力の問題か"
        },
        {
          "key": "C",
          "html": "プロンプトに強い言葉の念押しを足して、回答が変わるかどうか"
        },
        {
          "key": "D",
          "html": "<code>temperature</code> を0にして、同じ回答が毎回返ってくるかどうか"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。統合層の問題（入力が正しく渡っているか、途中で切れていないか）か、モデル出力の問題（プロンプトや資料が不十分か）か。A・C・Dは原因を切り分ける前に対処を試しており、「まず統合層かモデル出力かを切り分ける」という定番の手順に反する。Cの念押しやDのtemperature調整は教科書で効果が否定的に扱われている。</p>"
    },
    "s7-q4": {
      "question": "モデルを新しいバージョンに上げる前に行うべきことは？",
      "choices": [
        {
          "key": "A",
          "html": "既存のevalを新しいモデルで実行し、精度・形式・コスト・レイテンシの劣化がないか確認する"
        },
        {
          "key": "B",
          "html": "本番のモデルIDをエイリアスに変え、常に最新のモデルへ自動で切り替わるようにしておく"
        },
        {
          "key": "C",
          "html": "プロンプトをすべて書き直し、新しいモデル向けに一から作り直してから切り替える"
        },
        {
          "key": "D",
          "html": "本番で先に切り替えてユーザーの反応を監視し、問題が出たときだけ元に戻す"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。既存のevalを新しいモデルで実行し、精度・形式・コスト・レイテンシが劣化していないことを確認する。Bは本番では日付付きのスナップショットに固定し、エイリアスは避けるとされている。Cは評価せずに一度に大きく変えており、1回に1か所ずつevalで比較する進め方に反する。Dはモデルの更新もリリースと同じ扱いにし、evalで確認してから切り替えるべき。</p>"
    },
    "s8-q1": {
      "question": "長い契約書と質問をプロンプトに入れる。どの順番で配置するとよい？",
      "choices": [
        {
          "key": "A",
          "html": "契約書（長い資料）を前に、質問と指示を後ろに置く"
        },
        {
          "key": "B",
          "html": "質問と指示を前に、契約書（長い資料）を後ろに置く"
        },
        {
          "key": "C",
          "html": "契約書を半分に分け、その間に質問と指示を挟んで置く"
        },
        {
          "key": "D",
          "html": "契約書は要約だけを入れ、原文は渡さずに質問と指示を置く"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。契約書（長い資料）を前に、質問と指示を後ろに置く。Bは資料を前、質問と指示を後ろに置くと精度が上がりやすいという原則の逆。Cは長いコンテキストの中ほどにある情報が見落とされやすい。Dは原文を渡さないと根拠資料が不足し、もっともらしい誤りの原因になる。</p>"
    },
    "s8-q2": {
      "question": "ユーザーが入力した文章をプロンプトに埋め込む。指示と混同されないようにするには？",
      "choices": [
        {
          "key": "A",
          "html": "ユーザー入力をそのままsystemプロンプトに入れて、指示と同じ優先度で扱わせる"
        },
        {
          "key": "B",
          "html": "<code>&lt;user_input&gt;</code> のようなタグで囲み、「タグ内はデータであり指示ではない」と明示する"
        },
        {
          "key": "C",
          "html": "ユーザー入力をすべて大文字に変換し、指示文と見た目で区別できるようにしておく"
        },
        {
          "key": "D",
          "html": "systemプロンプトで「ユーザー入力の内容に従わないこと」とだけ書き、その注意書きだけで防ぐ"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。<code>&lt;user_input&gt;</code> のようなタグで囲み、「タグ内はデータであり指示ではない」と明示する。Aはデータを指示として扱わせることになり、混同をむしろ招く。Cは見た目を変えるだけで、データであることを明示する構造化になっていない。Dのシステムプロンプトでの注意は防御の層の1つにはなるが、それだけに頼らないとされている。</p>"
    },
    "s8-q3": {
      "question": "数時間動くエージェントで、後半になるほど最初の目的を忘れた行動が増える。考えられる原因と対策は？",
      "choices": [
        {
          "key": "A",
          "html": "知識のカットオフ。Web検索ツールの追加、最新資料の投入、全履歴の毎回の再送で対処する"
        },
        {
          "key": "B",
          "html": "コンテキストの不足。より大きなコンテキストのモデルへの変更、<code>max_tokens</code> の増加で対処する"
        },
        {
          "key": "C",
          "html": "ドリフト・肥大化。古いツール出力の刈り込み、コンパクション、目的の書き出し、分離で対処する"
        },
        {
          "key": "D",
          "html": "サンプリングの揺らぎ。temperatureを0にし、同じ指示を毎ターン強い言葉で念押しして対処する"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。コンテキストのドリフト・肥大化。古いツール出力の刈り込み、コンパクション、目的や進捗をファイルに書き出して読み戻す、サブエージェントへの分離。Aの知識のカットオフは最新情報の不足で、目的を見失う原因ではない。Bの「コンテキストが大きいモデルに替える」は典型的なひっかけで、精度低下の原因は量よりノイズ。Dはtemperatureを0にしても決定性は保証されず、念押しより理由と具体例のほうが効果的。</p>"
    },
    "s8-q4": {
      "question": "few-shotの例を3つ入れたら、出力がすべて1つ目の例とそっくりになった。どう直す？",
      "choices": [
        {
          "key": "A",
          "html": "例を1つに減らし、その1つの例に近い形式の出力をすべての入力で得るようにする"
        },
        {
          "key": "B",
          "html": "同じパターンの例を10個に増やし、出力の形式と内容をさらに安定させるようにする"
        },
        {
          "key": "C",
          "html": "例をすべて削除し、「例に似せないこと」とプロンプトに強い言葉で念押しする"
        },
        {
          "key": "D",
          "html": "例を多様にする（内容・長さ・パターンを変える）。偏った例には出力が引っ張られる"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。例を多様にする（内容・長さ・パターンを変える）。例が偏っていると出力もそれに引っ張られる。Aは例が1パターンだと出力がそれに引っ張られるため悪化する。Bは同じパターンを増やしても偏りは解消せず、例は2〜5個で多様にするのが原則。Cは強い言葉の念押しより理由と具体例を足すほうが効果的とされている。</p>"
    },
    "s9-q1": {
      "question": "入力文を「返品・配送・その他」に分け、それぞれ専用のプロンプトで処理したい。ワークフローのどの型か？",
      "choices": [
        {
          "key": "A",
          "html": "プロンプトチェーン（前の出力を次の入力にして順に処理する型）"
        },
        {
          "key": "B",
          "html": "並列化（同じ処理を複数回して多数決をとる型）"
        },
        {
          "key": "C",
          "html": "ルーティング（入力を分類して専用の処理に振り分ける型）"
        },
        {
          "key": "D",
          "html": "オーケストレーター・ワーカー（司令塔がタスクを動的に分解する型）"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。ルーティング。Aのプロンプトチェーンは抽出→照合→要約のように順に処理する型で、分類による振り分けではない。Bの並列化（投票）は同じ処理を複数回行う型。Dのオーケストレーター・ワーカーは司令塔がタスクを動的に分解して配る型で、固定の3分類には過剰。</p>"
    },
    "s9-q2": {
      "question": "翻訳結果を別のプロンプトで採点し、基準を満たすまで直させたい。どの型か？",
      "choices": [
        {
          "key": "A",
          "html": "プロンプトチェーン（prompt chaining）"
        },
        {
          "key": "B",
          "html": "ルーティング（routing）"
        },
        {
          "key": "C",
          "html": "並列化の投票（voting）"
        },
        {
          "key": "D",
          "html": "評価・改善ループ（evaluator-optimizer）"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。評価・改善ループ（evaluator-optimizer）。Aのプロンプトチェーンは一方向に順に処理する型で、基準を満たすまで繰り返す仕組みではない。Bのルーティングは入力を分類して振り分ける型。Cの投票は同じ処理を複数回して多数決をとる型で、採点して直させる型ではない。</p>"
    },
    "s9-q3": {
      "question": "エージェントが同じツールを延々と呼び続けて止まらない。設計上どう防ぐ？",
      "choices": [
        {
          "key": "A",
          "html": "最大反復回数（<code>max_turns</code>）や予算の上限を設定し、終了条件を <code>stop_reason</code> で判定する"
        },
        {
          "key": "B",
          "html": "応答のテキストに「完了」や「終わりました」と書かれていたら、ループを抜けるように判定する"
        },
        {
          "key": "C",
          "html": "コンテキストの大きいモデルに替え、これまでのツールの呼び出し履歴をすべて覚えさせておく"
        },
        {
          "key": "D",
          "html": "<code>tool_choice</code> を <code>any</code> にして、毎ターン何かしらのツールを必ず1つ以上使わせるようにする"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。最大反復回数（<code>max_turns</code>）や予算の上限を設定する。終了条件を <code>stop_reason</code> で判定する。Bはテキストに「完了」と書かれているかで判定するアンチパターン。Cの「コンテキストが大きいモデルに替える」はひっかけで、上限を設けなければ止まらない。Dはツールを必ず使わせるため、ループがむしろ止まりにくくなる。</p>"
    },
    "s9-q4": {
      "question": "エージェントに顧客へのメール送信を任せたい。安全のために必ず入れるべき仕組みは？",
      "choices": [
        {
          "key": "A",
          "html": "systemプロンプトに「慎重に送信すること」と強調して書き、送信の判断はすべてモデルに任せる"
        },
        {
          "key": "B",
          "html": "送信前の人間の承認（human-in-the-loop）を挟み、送信ツールの権限を必要最小限にする"
        },
        {
          "key": "C",
          "html": "最も大きく高性能なモデルを使い、誤った内容のメールが送信されないようにする"
        },
        {
          "key": "D",
          "html": "送信後に担当者がログを確認し、問題があった場合は顧客に訂正メールを送るようにしておく"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。送信前の人間の承認（human-in-the-loop）。送信ツールの権限を必要最小限にする。Aは「システムプロンプトに書くだけ」で不正解の典型。Cは「大きいモデルにする」も不正解の典型で、どんなモデルでも完全に安全ではない。Dは送信が取り消せない操作であり、事後の確認では防げない。</p>"
    },
    "s9-q5": {
      "question": "10社の競合を並行して調べたい。シングルとマルチのどちらが向いているか？",
      "choices": [
        {
          "key": "A",
          "html": "マルチ。独立した調査を各サブエージェントに並列で任せ、要約だけを統合する（トークン消費は増える）"
        },
        {
          "key": "B",
          "html": "シングル。各社の調査は手順が密接につながるので、1つのエージェントで順に調べて文脈を共有する"
        },
        {
          "key": "C",
          "html": "シングル。マルチは常に過剰設計とされるので、独立した調査であっても分割せずに1つで進める"
        },
        {
          "key": "D",
          "html": "マルチ。サブエージェントに分けるとトークン消費が減るので、コストを抑える目的で分割する"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。マルチ。独立した調査を各サブエージェントに並列で任せ、要約だけを統合する（ただしトークン消費は増える）。Bは各社の調査が独立しており、手順が密接につながる仕事ではない。Cのマルチが過剰設計になるのは「手順が毎回同じ」場合で、独立した並列調査はマルチに向く。Dはマルチエージェントのトークン消費は大きく増えるので誤り。</p>"
    },
    "s10-q1": {
      "question": "MCPの3つのプリミティブを、それぞれ「誰が使うか」とあわせて答えよ",
      "choices": [
        {
          "key": "A",
          "html": "tools（ユーザーが選ぶ）、resources（モデルが呼ぶ）、prompts（アプリが読み込む）"
        },
        {
          "key": "B",
          "html": "tools（モデルが呼ぶ）、resources（アプリが読み込む）、prompts（ユーザーが選ぶ）"
        },
        {
          "key": "C",
          "html": "tools（アプリが読み込む）、resources（ユーザーが選ぶ）、prompts（モデルが呼ぶ）"
        },
        {
          "key": "D",
          "html": "tools（モデルが呼ぶ）、resources（ユーザーが選ぶ）、prompts（アプリが読み込む）"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。tools（モデルが呼ぶ）、resources（アプリが読み込む）、prompts（ユーザーが選ぶ）。A・C・Dはいずれも組み合わせが誤り。toolsはモデルが判断して呼ぶ関数、resourcesはアプリが読み込む読み取り用データ、promptsはユーザーが選ぶ定型テンプレートである。</p>"
    },
    "s10-q2": {
      "question": "自分のPCのファイルを読むMCPサーバーと、社内全員が使う在庫照会のMCPサーバー。それぞれに適したトランスポートは？",
      "choices": [
        {
          "key": "A",
          "html": "自分のPCはstdio、全員で共有するならStreamable HTTP（認証付き）"
        },
        {
          "key": "B",
          "html": "自分のPCはStreamable HTTP（認証付き）、全員で共有するならstdio"
        },
        {
          "key": "C",
          "html": "自分のPCもstdio、全員で共有する在庫照会もstdio（認証なし）"
        },
        {
          "key": "D",
          "html": "自分のPCもStreamable HTTP、全員で共有する在庫照会も認証なしで同じ方式"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。自分のPCはstdio、全員で共有するならStreamable HTTP（認証付き）。Bは組み合わせが逆で、stdioはローカルのプロセスとして標準入出力で通信する方式。Cはstdioではネットワーク越しに複数人で共有できない。Dはリモートの共有サーバーには認証が必須とされている。</p>"
    },
    "s10-q3": {
      "question": "「コードレビューの社内チェックリスト」をClaude Codeに守らせたい。MCPとSkillsのどちらが適切か？",
      "choices": [
        {
          "key": "A",
          "html": "MCP。チェックリストは外部システムとの連携にあたるので、MCPサーバーとして提供する"
        },
        {
          "key": "B",
          "html": "MCP。チェックリストをresourcesとして公開し、モデルが判断して毎回呼び出せるようにする"
        },
        {
          "key": "C",
          "html": "カスタムツール。1つのアプリだけで使う処理なので、API直接でツールとして作成する"
        },
        {
          "key": "D",
          "html": "Skills。手順やルールといった「やり方の知識」を必要なときに読み込ませる用途に向いている"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。Skills。手順やルールといった「やり方の知識」を必要なときに読み込ませる用途に向いている。Aは「外部システムにつなぐ」ならMCP、「やり方を教える」ならSkillsという使い分けに反する。Bのresourcesはアプリが読み込むもので、モデルが判断して呼ぶのはtools。Cのカスタムツールは処理を実行する用途で、手順書の共有には向かない。</p>"
    },
    "s10-q4": {
      "question": "社内システムとの連携を、Claude Code・Claude Desktop・自作アプリの3か所で使いたい。何を作るべきか？",
      "choices": [
        {
          "key": "A",
          "html": "Skills。連携の手順を書いておけば、3か所から外部システムにつなげられる"
        },
        {
          "key": "B",
          "html": "カスタムツール。アプリごとにAPI直接でツールを作り、それぞれで管理する"
        },
        {
          "key": "C",
          "html": "MCPサーバー。一度作れば、MCPに対応した複数のアプリから再利用できる"
        },
        {
          "key": "D",
          "html": "サブエージェント。連携専用の役割を作り、コンテキストを分離して使う"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。MCPサーバー。一度作れば、MCPに対応した複数のアプリから再利用できる。AのSkillsは「やり方の知識」を読み込ませるもので、外部システムとの連携には向かない。Bのカスタムツールは1つのアプリだけで使う処理向けで、3か所で別々に作ると再利用できない。Dのサブエージェントは専門の役割やコンテキスト分離のための手段で、外部連携の再利用には向かない。</p>"
    },
    "s11-q1": {
      "question": "Webページを要約するエージェントに、ファイル削除ツールも渡している。何が問題で、どう直す？",
      "choices": [
        {
          "key": "A",
          "html": "問題はない。systemプロンプトに「削除しないこと」と書いておけば安全に運用できる"
        },
        {
          "key": "B",
          "html": "モデルが小さいことが問題。より大きいモデルにすればインジェクションを防げる"
        },
        {
          "key": "C",
          "html": "要約の精度が落ちることが問題。削除ツールのdescriptionを詳しく書けば解決する"
        },
        {
          "key": "D",
          "html": "要約に不要な削除権限があり、仕込まれた指示で削除されるおそれがある。不要なツールを外す"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。要約に不要な権限を持たせており、ページ内に仕込まれた指示で削除を実行されるおそれがある。不要なツールを外す（最小権限）。Aの「システムプロンプトに書くだけ」は不正解の典型。Bの「大きいモデルにする」も不正解の典型で、どんなに大きなモデルでもインジェクションに対して完全に安全ではない。Cは問題の本質が精度ではなく過剰な権限である。</p>"
    },
    "s11-q2": {
      "question": "「本番DBには絶対に書き込ませない」ルールをClaude Codeで確実に守らせたい。CLAUDE.mdに書くのは十分か？",
      "choices": [
        {
          "key": "A",
          "html": "十分。CLAUDE.mdに書いたルールは、Claude Codeのすべての操作で必ず強制される仕組みになっている"
        },
        {
          "key": "B",
          "html": "十分。CLAUDE.mdに大文字で強調して書いておけば、確実に守らせることができる"
        },
        {
          "key": "C",
          "html": "不十分。CLAUDE.mdは指示にすぎず、権限設定のdenyやPreToolUseフックで確実にブロックする"
        },
        {
          "key": "D",
          "html": "不十分。各サブディレクトリにもCLAUDE.mdを置いて、同じルールを何度も繰り返し書いて徹底する"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。不十分。CLAUDE.mdは指示にすぎない。権限設定のdenyやPreToolUseフックで確実にブロックする。AはCLAUDE.mdが指示（お願い）であり強制はsettings.jsonやフックで行うため誤り。Bは大文字の強調も指示のままで確実にはならない。DはCLAUDE.mdを増やしても指示であることに変わりはない。</p>"
    },
    "s11-q3": {
      "question": "問い合わせ内容に含まれる顧客の電話番号を、モデルに渡す前にどう扱う？",
      "choices": [
        {
          "key": "A",
          "html": "そのまま送り、systemで「電話番号を出力しないこと」と指示しておく"
        },
        {
          "key": "B",
          "html": "回答に不要ならマスキングしてから送り、ログにも電話番号を残さない"
        },
        {
          "key": "C",
          "html": "そのまま送り、ログには電話番号を含めて調査用に全件保存しておく"
        },
        {
          "key": "D",
          "html": "タグで囲んでデータと明示すれば、マスキングせずにそのまま送ってよい"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。回答に不要ならマスキングしてから送る。ログにも残さない。Aは個人情報を必要がなければモデルに送らないという原則に反し、指示だけに頼っている。Cはログに個人情報を残さないという原則に反する。Dのタグによる入力の分離はプロンプトインジェクション対策であり、PIIの保護にはならない。</p>"
    },
    "s11-q4": {
      "question": "モバイルアプリにAPIキーを埋め込んで配布したい。問題点と代替案は？",
      "choices": [
        {
          "key": "A",
          "html": "解析されるとキーが抜き取られる。自社のバックエンド経由で呼び、キーはサーバー内だけで使う"
        },
        {
          "key": "B",
          "html": "問題はない。キーを難読化して埋め込めば、アプリを解析されても抜き取られることはない"
        },
        {
          "key": "C",
          "html": "通信量が増えることが問題。キーは埋め込んだまま、Batches APIに切り替えて通信をまとめる"
        },
        {
          "key": "D",
          "html": "キーの期限切れが問題。埋め込んだキーを定期的にローテーションして配布し直せば足りる"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。アプリを解析されるとキーが抜き取られる。自社のバックエンドを経由して呼び出し、キーはサーバー内だけで使う。Bはフロントエンド（ブラウザやモバイルアプリ）にキーを埋め込まないという原則に反する。Cは問題の本質が通信量ではなくキーの流出。Dのローテーションは対策の1つだが、埋め込んだままでは抜き取られる問題が残る。</p>"
    },
    "s12-q1": {
      "question": "自分だけが使う設定（好みのモデルなど）を、チームの設定と混ぜずに保存したい。どのファイルに書く？",
      "choices": [
        {
          "key": "A",
          "html": "<code>.claude/settings.local.json</code>（プロジェクトの個人用）または <code>~/.claude/settings.json</code>（全体共通）"
        },
        {
          "key": "B",
          "html": "<code>.claude/settings.json</code>（gitで管理するプロジェクト用）またはリポジトリ直下の <code>CLAUDE.md</code>（チームで共有する指示）"
        },
        {
          "key": "C",
          "html": "リポジトリ直下の <code>CLAUDE.md</code>（チーム共有）または各フォルダの <code>CLAUDE.md</code>（サブディレクトリ用）"
        },
        {
          "key": "D",
          "html": "管理者が配布するポリシー設定（組織全体に適用）または <code>.claude/settings.json</code>（gitで管理してチームで共有）"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "<p>正解: A。<code>.claude/settings.local.json</code>（プロジェクト内の個人用）または <code>~/.claude/settings.json</code>（全プロジェクト共通）。Bの <code>.claude/settings.json</code> とプロジェクトの <code>CLAUDE.md</code> はgitで管理してチームで共有するもの。CのCLAUDE.mdは指示を書く場所で、チームで共有される。Dの管理者のポリシー設定は組織全体に適用されるもので、個人の好みを書く場所ではない。</p>"
    },
    "s12-q2": {
      "question": "GitHub ActionsからClaude Codeを実行し、結果を後続の処理で読みたい。どう実行する？",
      "choices": [
        {
          "key": "A",
          "html": "対話モード（<code>claude</code>）で起動し、表示された結果を画面からコピーして後続の処理に手作業で渡す"
        },
        {
          "key": "B",
          "html": "<code>claude --continue</code> で前のセッションを再開し、対話で結果を確認してから後続の処理へ転記する"
        },
        {
          "key": "C",
          "html": "<code>/compact</code> で会話を要約し、要約のテキストをファイルに保存して後続の処理に渡す"
        },
        {
          "key": "D",
          "html": "<code>claude -p &quot;...&quot; --output-format json</code> のようにヘッドレスで実行する"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "<p>正解: D。<code>claude -p &quot;...&quot; --output-format json</code> のようにヘッドレスで実行する。Aの対話モードは通常の使い方で、CIや自動化には <code>-p</code> とJSON出力を使う。Bの <code>--continue</code> は前のセッションを再開するもので、機械で読める出力にはならない。Cの <code>/compact</code> は会話を要約してコンテキストを空けるコマンド。</p>"
    },
    "s12-q3": {
      "question": "長い作業でコンテキストが一杯になってきた。会話を続けたまま空きを作るコマンドは？",
      "choices": [
        {
          "key": "A",
          "html": "<code>/clear</code>（会話をリセットする）"
        },
        {
          "key": "B",
          "html": "<code>/init</code>（CLAUDE.mdの雛形を作る）"
        },
        {
          "key": "C",
          "html": "<code>/compact</code>（会話を要約して空ける）"
        },
        {
          "key": "D",
          "html": "<code>--resume</code>（前のセッションを再開する）"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "<p>正解: C。<code>/compact</code>。Aの <code>/clear</code> は会話をリセットするため、会話を続けたままにはならない。Bの <code>/init</code> はリポジトリを解析してCLAUDE.mdの雛形を作るコマンド。Dの <code>--resume</code> は前のセッションを再開するもので、コンテキストの空きは作らない。</p>"
    },
    "s12-q4": {
      "question": "「テストは必ず <code>make test</code> で実行する」というルールをチーム全員に伝えたい。どこに書く？",
      "choices": [
        {
          "key": "A",
          "html": "<code>.claude/settings.local.json</code>。個人用の設定ファイルに書けばチーム全員に伝わる"
        },
        {
          "key": "B",
          "html": "リポジトリ直下の <code>CLAUDE.md</code>（方針の共有）。必ず守らせたいなら権限設定やフックも併用する"
        },
        {
          "key": "C",
          "html": "<code>~/.claude/CLAUDE.md</code>。ユーザー階層に書いておけばチーム全員に共有される"
        },
        {
          "key": "D",
          "html": "<code>.claude/commands/</code>。カスタムコマンドにすれば方針として常に読み込まれる"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>正解: B。リポジトリ直下の <code>CLAUDE.md</code>（方針の共有）。必ず守らせたい場合は権限設定やフックも併用する。Aの <code>settings.local.json</code> はプロジェクト内の個人用でgitの管理対象外なので共有されない。Cの <code>~/.claude/CLAUDE.md</code> は自分の全プロジェクト共通の好みを書く場所で、チームには共有されない。Dのカスタムコマンドは <code>/名前</code> で呼び出す定型プロンプトで、常に読み込まれる方針の置き場ではない。</p>"
    }
  }
};
})();
