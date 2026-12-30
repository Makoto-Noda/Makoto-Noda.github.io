(function () {
  window.TEXTBOOK_DATA = window.TEXTBOOK_DATA || {};
  window.TEXTBOOK_DATA["REG_COMPLIANCE"] = {
  "title": "規制・コンプライアンス徹底解説 HIPAA / PHI・BAA・秘匿特権・GDPR・FedRAMP",
  "toc": [
    {
      "id": "tb-1",
      "text": "0. まず“考え方”：規制制約は「コスト・使い勝手」より先に効く",
      "level": 2
    },
    {
      "id": "tb-2",
      "text": "1. HIPAA と PHI（米国の医療情報保護）",
      "level": 2
    },
    {
      "id": "tb-3",
      "text": "登場人物（試験で混同しやすい）",
      "level": 3
    },
    {
      "id": "tb-4",
      "text": "2. BAA（PHIを扱うための必須契約）",
      "level": 2
    },
    {
      "id": "tb-5",
      "text": "レビューを通りやすい形（証跡までがセット）",
      "level": 3
    },
    {
      "id": "tb-6",
      "text": "3. 弁護士・依頼者間の秘匿特権（Attorney-client privilege）",
      "level": 2
    },
    {
      "id": "tb-7",
      "text": "AIで何が問題になるか",
      "level": 3
    },
    {
      "id": "tb-8",
      "text": "4. GDPR・データレジデンシー・DPA（EUの個人データ保護）",
      "level": 2
    },
    {
      "id": "tb-9",
      "text": "設計での効き方",
      "level": 3
    },
    {
      "id": "tb-10",
      "text": "5. FedRAMP・impact level・政府向け",
      "level": 2
    },
    {
      "id": "tb-11",
      "text": "通りやすい選択肢（例）",
      "level": 3
    },
    {
      "id": "tb-12",
      "text": "6. 社内データレジデンシー方針（“工学でなく調達”）",
      "level": 2
    },
    {
      "id": "tb-13",
      "text": "7. 共通して“通りやすい形” と 銀行の失敗例",
      "level": 2
    },
    {
      "id": "tb-14",
      "text": "8. まとめ表（制約 → 除外されがち → 通りやすい → 決め手）",
      "level": 2
    },
    {
      "id": "tb-15",
      "text": "用語集（関連サブ用語）",
      "level": 2
    },
    {
      "id": "tb-16",
      "text": "予想問題（規制・コンプライアンス特化・日英）",
      "level": 2
    }
  ],
  "html": "<section>\n  <h2 id=\"tb-1\">0. まず“考え方”：規制制約は「コスト・使い勝手」より<u>先</u>に効く</h2>\n  <p>この分野で一番大事な考え方は、順番です。エントリーポイント（Claude.ai / API / Claude Code など）やデリバリールート（Anthropic直 / Bedrock / Vertex / Foundry）を選ぶとき、<strong>規制の制約はコストや使い勝手や構築の手間より“先”に選択肢を消します</strong>。</p>\n  <div class=\"flow\">\n    <div class=\"fbox\">① 規制制約で<br><b>選択肢を除外</b></div><div class=\"farr\">→</div>\n    <div class=\"fbox\">② 残った中から<br>コスト・レイテンシ</div><div class=\"farr\">→</div>\n    <div class=\"fbox\">③ 使い勝手・<br>構築の手間で決定</div>\n  </div>\n  <div class=\"exam-tip\"><b>試験で問われる型：</b>「その制約が、なぜその選択肢を<strong>除外（rule out）</strong>するのか」。推奨するときは<strong>支配する制約（governing constraint）を声に出して名指し</strong>し、好みが選ぶ前に制約に選択肢を消させます。例：「HIPAAのBAAが無い構成だから、まずそのルートは外れる」。</div>\n  <p class=\"muted\">※ 本資料は学習目的の解説です。規制対応の可否・範囲は変化します。実務では必ず Anthropic の公式ドキュメント / Trust Center（信頼センター）で、<strong>使う構成・モデル・リージョンごとに現在の対応状況を確認</strong>してください。</p>\n</section><section>\n  <h2 id=\"tb-2\">1. HIPAA と PHI（米国の医療情報保護）</h2>\n  <div class=\"termhead\"><span class=\"tterm\">HIPAA</span><span class=\"tread\">ヒッパ / Health Insurance Portability and Accountability Act</span></div>\n  <p><b>米国の医療情報を守る連邦法</b>です。医療機関や保険者が扱う患者の健康情報を、どう使い・開示し・保護すべきかの基準を定めています。日本の個人情報保護法の「医療版・米国版」とイメージすると入りやすいです。</p>\n  <div class=\"termhead\"><span class=\"tterm\">PHI</span><span class=\"tread\">Protected Health Information（保護対象保健情報）</span></div>\n  <p>HIPAAが守る対象データ。<strong>個人を特定できる健康情報</strong>のことです。例：氏名・住所と結びついた診断名・処方・検査結果・保険番号など。「誰の」健康情報かが分かるもの、と考えてください。</p>\n  <h3 id=\"tb-3\">登場人物（試験で混同しやすい）</h3>\n  <table>\n    <thead><tr><th>用語</th><th>意味</th></tr></thead>\n    <tbody>\n      <tr><td><b>covered entity</b><br>（適用対象事業体）</td><td>病院・診療所・保険会社など、PHIを本来持つ主体。</td></tr>\n      <tr><td><b>business associate</b><br>（ビジネスアソシエイト）</td><td>covered entity の<strong>代わりに</strong>PHIを処理するベンダー。AIベンダー（Anthropic等）はここに当たりうる。</td></tr>\n      <tr><td><b>subprocessor</b><br>（再処理者）</td><td>business associate がさらに使う下請け。データ経路上の全員が対象になる点に注意。</td></tr>\n    </tbody>\n  </table>\n  <div class=\"keypoint\"><b>試験の核心：</b>HIPAA準拠かどうかは、<strong>「今まさに使っている構成（configuration）に BAA が結ばれているか」</strong>で決まります。「米国リージョンに置いてあるから大丈夫」ではありません（データの置き場所＝residency の話とは別）。データ経路（モデル・検索・ログ・下請け）全体が対象です。</div>\n  <div class=\"pitfall\"><b>よくある誤解：</b>「US リージョンに置けばHIPAA OK」は<strong>誤り</strong>。地理的な場所（residency）と、契約（BAA）で覆われているかは別物。BAAが無ければ、技術的にどれだけ堅牢でも非準拠です。</div>\n</section><section>\n  <h2 id=\"tb-4\">2. BAA（PHIを扱うための必須契約）</h2>\n  <div class=\"termhead\"><span class=\"tterm\">BAA</span><span class=\"tread\">Business Associate Agreement（ビジネスアソシエイト契約）</span></div>\n  <p>HIPAA の下で、<strong>ベンダー（business associate）が covered entity に代わってPHIを処理することを許可する契約</strong>です。双方の保護義務・責任範囲を定めます。<strong>これが無ければ、そのベンダー経由でPHIを扱うのは非準拠</strong>——技術的な統制がどれだけ完璧でも関係ありません。</p>\n  <div class=\"keypoint\"><b>最重要ポイント①：BAAは「構成ごと（per-configuration）」。</b>ある構成（例：Bedrock上の特定設定）で結んだBAAは、<strong>別の構成に自動では及びません</strong>。別のルート・別の設定を使うなら、そこがBAAで覆われているかを個別に確認します。<br><b>最重要ポイント②：BAAがあっても、対象外の機能は使えない。</b>とくに<strong>ベータ機能（beta features）は原則BAAの対象外</strong>。BAAの“存在”だけでなく、使う機能が対象（eligible）かどうか（feature eligibility）が問われます。</div>\n  <h3 id=\"tb-5\">レビューを通りやすい形（証跡までがセット）</h3>\n  <ul>\n    <li>HIPAA対応（HIPAA-ready）の Enterprise プラン、または一次API構成で、<strong>署名済みBAA</strong>のもとに使う。</li>\n    <li>管理設定で<strong>HIPAAコンプライアンスを有効化</strong>し、<strong>対象（eligible）機能のみ</strong>を使う。</li>\n    <li><b>証跡（evidence）</b>：署名済みBAA＋「HIPAA有効」を示す管理画面＋対象機能リスト。<strong>レビュアーは“証跡”を見て判断</strong>します（「対応しています」という主張だけでは通りません）。</li>\n  </ul>\n  <div class=\"exam-tip\"><b>選択肢の切り方：</b>「BAAが無い構成」「ベータ機能を含む構成」は<strong>まず除外</strong>。既に別ルートでBAAを持っていても、使う構成が覆われていなければ使えません。</div>\n</section><section>\n  <h2 id=\"tb-6\">3. 弁護士・依頼者間の秘匿特権（Attorney-client privilege）</h2>\n  <div class=\"termhead\"><span class=\"tterm\">Attorney-client privilege</span><span class=\"tread\">弁護士・依頼者間の秘匿特権</span></div>\n  <p>弁護士と依頼者の間のやり取りを<strong>秘密に保つ法的な保護</strong>です。原則として、その内容の開示を（裁判でも）強制されません。法律事務所にとって非常に重い制約です。</p>\n  <h3 id=\"tb-7\">AIで何が問題になるか</h3>\n  <p>秘匿特権のある資料をAIに扱わせるなら、事務所が<strong>監査証跡（audit trail）をエンドツーエンドで“所有”できる</strong>必要があります。つまり「いつ・誰が・どの資料を・どう処理したか」の完全な記録を、事務所が自分の管理下で保持し、開示手続（discovery）で提出できる状態です。</p>\n  <table>\n    <thead><tr><th>除外されがち</th><th>レビューを通りやすい</th></tr></thead>\n    <tbody>\n      <tr><td>コンシューマ版 Claude.ai。監査を自社で完結できないもの。（Claude for Work は管理統制・監査ログを足すが、証跡がAnthropic側インフラにあるため、事務所が“完全所有”できるかは別問題）</td>\n          <td>事務所<strong>自身のアプリ</strong>＋承認済みゲートウェイ背後の <strong>API/SDK</strong>、SSO認証、<strong>全リクエストをログ</strong>。事務所が監査証跡を端から端まで所有する。</td></tr>\n    </tbody>\n  </table>\n  <div class=\"keypoint\"><b>ここが差がつく：</b>秘匿特権は<strong>「データがどこにあるか（residency）」の問題ではありません</strong>。決め手は<strong>「誰が監査証跡を所有するか」</strong>。だから“監査ログがある”だけでは足りず、“その証跡を事務所が完全に握れる”構成（自社ゲートウェイ背後のAPI/SDK）が求められます。</div>\n</section><section>\n  <h2 id=\"tb-8\">4. GDPR・データレジデンシー・DPA（EUの個人データ保護）</h2>\n  <div class=\"termhead\"><span class=\"tterm\">GDPR</span><span class=\"tread\">General Data Protection Regulation（EU一般データ保護規則）</span></div>\n  <p>EU/EEAの人々の<strong>個人データ</strong>の収集・処理・保存・移転を規律するEUの法律です。個人に強い権利を与え、企業には<strong>処理の適法根拠・データ最小化・保護</strong>を求めます。EU域外の企業でも、EUの人のデータを扱えば対象になりえます。</p>\n  <div class=\"termhead\"><span class=\"tterm\">データレジデンシー</span><span class=\"tread\">Data residency</span></div>\n  <p>データが<strong>指定した地域（例：EU内）の中でのみ処理・保存される</strong>という要件。見落としがちですが、<strong>ログ・キャッシュ・監視に残るコピー</strong>も“データが存在する場所”に含まれます。</p>\n  <div class=\"termhead\"><span class=\"tterm\">DPA</span><span class=\"tread\">Data Processing Agreement（データ処理契約）</span></div>\n  <p>データ管理者（顧客）と処理者（ベンダー）の間で、<strong>個人データをどう扱うか</strong>を定める契約。GDPRの世界での“取り扱いルールの契約”です。</p>\n  <h3 id=\"tb-9\">設計での効き方</h3>\n  <ul>\n    <li><b>データ最小化（data minimization）</b>：目的に必要以上の個人データを送らない。監視・分析に出す前に<strong>redact（伏字化）/ pseudonymise（仮名化）</strong>し、非識別化したデータで監視を機能させる（Module 3の考え方）。</li>\n    <li><b>ルートの選び方</b>：実行リージョンを固定できないルートは除外。<strong>リージョンを固定でき、既存クラウド契約からDPAを継承できるCSP経由（Bedrock / Vertex）</strong>が通りやすい。<strong>Foundry はホスティング形態でレジデンシー保証が変わる</strong>ため、使うモデルごとに要確認。</li>\n  </ul>\n  <div class=\"exam-tip\"><b>選択肢の切り方：</b>「リージョンを固定できない／グローバルエンドポイント既定」はGDPR・レジデンシーで<strong>除外</strong>。既定のままだとログが別リージョンに書かれてレジデンシー違反、という“静かな失敗”が典型（Module 4）。</div>\n</section><section>\n  <h2 id=\"tb-10\">5. FedRAMP・impact level・政府向け</h2>\n  <div class=\"termhead\"><span class=\"tterm\">FedRAMP</span><span class=\"tread\">Federal Risk and Authorization Management Program</span></div>\n  <p>米国政府が<strong>クラウドサービスに求めるセキュリティ認可の仕組み</strong>です。クラウドが政府データを扱えるかを、標準的な基準で審査・認可します。</p>\n  <div class=\"termhead\"><span class=\"tterm\">impact level（インパクトレベル）</span><span class=\"tread\">Low / Moderate / High、DoD の IL2〜IL5 など</span></div>\n  <p>ワークロードの機微度に応じた<strong>必要セキュリティ水準</strong>。<strong>必要レベルはワークロードが決め</strong>、使うルートは<strong>そのレベル以上で認可</strong>されていなければなりません。DoD（国防総省）向けには IL4/5 のようなより厳しい区分もあります。</p>\n  <h3 id=\"tb-11\">通りやすい選択肢（例）</h3>\n  <table>\n    <thead><tr><th>ルート</th><th>対応（例）</th></tr></thead>\n    <tbody>\n      <tr><td><b>Claude for Government (C4G)</b></td><td>FedRAMP High（民生ワークロード向け）。</td></tr>\n      <tr><td><b>AWS Bedrock GovCloud</b></td><td>FedRAMP High、DoD IL4/5。</td></tr>\n      <tr><td><b>GCP Vertex Assured Workloads</b></td><td>FedRAMP High、IL2。</td></tr>\n    </tbody>\n  </table>\n  <div class=\"keypoint\"><b>注意（model lag）：</b>認可された政府環境は<strong>最新モデルの到達が商用より遅れます</strong>。「使うルートが、必要なモデルを提供しているか」を必ず確認。認可外の環境・要求レベル未満は<strong>除外</strong>。</div>\n</section><section>\n  <h2 id=\"tb-12\">6. 社内データレジデンシー方針（“工学でなく調達”）</h2>\n  <p>会社が<strong>承認したクラウドベンダーのリスト</strong>の外は、<strong>技術的に可能でも使えません</strong>。これは<strong>調達（procurement）の問題であって、工学（engineering）の問題ではない</strong>のが要点。正解は「CIOが既に承認しているCSP上のルート」。技術的な良し悪しで議論しても、承認リストが優先します。</p>\n  <div class=\"exam-tip\"><b>試験の型：</b>「技術的にはどのルートでも動く」が、選択肢に“承認済みCSP”があればそれが正解。技術能力で選ぶ問題ではなく、<strong>すでに何が承認されているか</strong>で決まります。</div>\n</section><section>\n  <h2 id=\"tb-13\">7. 共通して“通りやすい形” と 銀行の失敗例</h2>\n  <p>多くの規制レビューを通る典型パターンは、<strong>自社アプリ＋承認済みLLMゲートウェイ（ログ・保持・ID統制を自社インフラに持つ）の背後で API/SDK を使う</strong>形です。逆に<strong>コンシューマ版 Claude.ai が最も引っかかりやすい</strong>（自社で監査を完結できないため）。</p>\n  <div class=\"pitfall\"><b>落とし穴（銀行の業務アシスタント）：</b>\n    <ol>\n      <li><b>ユーザーを名指しする前にClaude Codeを選択</b>：支店スタッフは端末（ターミナル）を使わない。エントリーポイントがユーザーに合っていない。</li>\n      <li><b>前案件の惰性でMCPを既定採用</b>：他にClaudeクライアントが無いのにMCP。再利用性が要らないのに複雑さのコストだけ払う。</li>\n      <li><b>最重要のコンプライアンスを最弱保証のサブエージェントに割当</b>：確実性が最も要る所を、最も保証の弱い仕組みに載せた。</li>\n    </ol>\n    <b>正解＝</b>APIを直接呼ぶ<strong>自作Webアプリ</strong>、コンプライアンスは<strong>決定論的なサーバーサイドコード</strong>、<strong>SSO認証</strong>、<strong>サーバー境界で監査</strong>。エントリーポイントは「作業とユーザー」に従う。\n  </div>\n</section><section>\n  <h2 id=\"tb-14\">8. まとめ表（制約 → 除外されがち → 通りやすい → 決め手）</h2>\n  <table class=\"sum\">\n    <thead><tr><th>制約</th><th>除外されがち</th><th>通りやすい</th><th>本当の決め手</th></tr></thead>\n    <tbody>\n      <tr><td><b>秘匿特権</b></td><td>コンシューマ版Claude.ai／自社で監査完結できないもの</td><td>自社アプリ＋ゲートウェイ背後のAPI/SDK、SSO、全ログ</td><td><b>誰が監査証跡を所有するか</b>（residencyではない）</td></tr>\n      <tr><td><b>HIPAA（PHI）</b></td><td>使用構成にBAAが無い／ベータ機能を含む構成</td><td>使用ルートでBAA対象の構成のAPI/SDK、対象機能のみ</td><td><b>使用構成のBAA適用</b>＋機能の対象性（residencyだけでは不足）</td></tr>\n      <tr><td><b>GDPR・レジデンシー</b></td><td>実行リージョンを固定できないルート</td><td>リージョン固定＋DPA継承のCSP経由（Bedrock/Vertex）。Foundryは要確認</td><td><b>リージョン固定</b>＋データ最小化＋ログ/キャッシュの所在</td></tr>\n      <tr><td><b>FedRAMP・政府</b></td><td>認可環境外／要求impactレベル未満</td><td>C4G、Bedrock GovCloud、Vertex Assured Workloads</td><td><b>認可環境＋要求レベル</b>（モデルは遅れて到達）</td></tr>\n      <tr><td><b>社内レジデンシー方針</b></td><td>承認CSPリスト外（技術能力に関わらず）</td><td>承認済みCSP上のルート</td><td><b>調達</b>（CIOが承認済みか）であって工学ではない</td></tr>\n    </tbody>\n  </table>\n  <p class=\"muted\">※ 各制約の現在の対応範囲は、コミット前に必ず Anthropic に確認（Trust Center 等）。ベータ機能・新モデルの対象性は変わります。</p>\n</section><section>\n    <h2 id=\"tb-15\">用語集（関連サブ用語）</h2>\n    <dl class=\"gloss\"><div class=\"gterm\"><dt>HIPAA</dt><dd>米国の医療情報保護法。PHIの使用・開示・保護の基準を定める。ベンダーがPHIを扱うにはBAAが必要。</dd></div>\n<div class=\"gterm\"><dt>PHI（Protected Health Information）</dt><dd>保護対象保健情報。個人を特定できる健康情報（診断・処方・検査結果＋氏名など）。</dd></div>\n<div class=\"gterm\"><dt>covered entity（適用対象事業体）</dt><dd>病院・保険者など、本来PHIを持つ主体。</dd></div>\n<div class=\"gterm\"><dt>business associate（ビジネスアソシエイト）</dt><dd>covered entityに代わってPHIを処理するベンダー。AIベンダーはここに当たりうる。</dd></div>\n<div class=\"gterm\"><dt>BAA（Business Associate Agreement）</dt><dd>ベンダーがcovered entityに代わりPHIを処理することを許可する契約。構成ごとに必要で、ベータ機能は原則対象外。無ければHIPAA非準拠。</dd></div>\n<div class=\"gterm\"><dt>HIPAA-ready</dt><dd>HIPAA対応の構成/プラン。BAA＋HIPAA有効化＋対象機能のみ、で運用する。</dd></div>\n<div class=\"gterm\"><dt>attorney-client privilege（弁護士・依頼者間の秘匿特権）</dt><dd>弁護士と依頼者のやり取りを秘密に保つ法的保護。AIでは監査証跡を事務所が完全所有できる構成が必要。</dd></div>\n<div class=\"gterm\"><dt>audit trail（監査証跡）</dt><dd>いつ・誰が・何を・どう処理したかの完全な記録。誰が所有するかが秘匿特権レビューの決め手。</dd></div>\n<div class=\"gterm\"><dt>discovery（開示手続）</dt><dd>訴訟で証拠の開示を求める手続。秘匿特権の対象は保護される。</dd></div>\n<div class=\"gterm\"><dt>GDPR（一般データ保護規則）</dt><dd>EU/EEAの個人データの収集・処理・保存・移転を規律するEU法。データ最小化・適法根拠・権利を要求。</dd></div>\n<div class=\"gterm\"><dt>data residency（データレジデンシー）</dt><dd>データを指定地域内でのみ処理・保存する要件。ログ・キャッシュのコピーも含む。</dd></div>\n<div class=\"gterm\"><dt>DPA（Data Processing Agreement）</dt><dd>管理者と処理者の間の個人データ処理契約。CSP契約から継承できることが多い。</dd></div>\n<div class=\"gterm\"><dt>data minimization（データ最小化）</dt><dd>目的に必要以上の個人データを扱わない原則。</dd></div>\n<div class=\"gterm\"><dt>redact（リダクト/伏字化）</dt><dd>機微情報を消す・黒塗りにする。ログ・監視に出す前に適用。</dd></div>\n<div class=\"gterm\"><dt>pseudonymise（仮名化）</dt><dd>個人を直接特定できないよう識別子を置き換える。</dd></div>\n<div class=\"gterm\"><dt>retention（保持）</dt><dd>データをどれだけの期間保存するか。短くするほどリスクは下がる。</dd></div>\n<div class=\"gterm\"><dt>FedRAMP</dt><dd>米政府がクラウドに求めるセキュリティ認可プログラム。Low/Moderate/Highの区分。</dd></div>\n<div class=\"gterm\"><dt>impact level（インパクトレベル）</dt><dd>ワークロードの機微度に応じた必要セキュリティ水準。DoDのIL2〜IL5など。</dd></div>\n<div class=\"gterm\"><dt>C4G（Claude for Government）</dt><dd>政府向けClaude。FedRAMP High（民生）に対応。</dd></div>\n<div class=\"gterm\"><dt>GovCloud（AWS）</dt><dd>米政府向けに分離されたAWS環境。Bedrock GovCloudでFedRAMP High/IL4/5。</dd></div>\n<div class=\"gterm\"><dt>Assured Workloads（GCP）</dt><dd>コンプライアンス境界を強制するGCPの仕組み。Vertexで FedRAMP High/IL2。</dd></div>\n<div class=\"gterm\"><dt>model lag（モデルの遅延）</dt><dd>認可された政府環境では最新モデルの到達が商用より遅れること。</dd></div>\n<div class=\"gterm\"><dt>gateway（LLMゲートウェイ）</dt><dd>全リクエストを通す中央の関所。認証・ログ・保持・ポリシーを一元的に効かせる。</dd></div>\n<div class=\"gterm\"><dt>SSO（シングルサインオン）</dt><dd>1つの認証で複数システムにログインできる仕組み。企業の本人確認の要。</dd></div>\n<div class=\"gterm\"><dt>SAML / SCIM</dt><dd>SSO/ID連携の標準（SAML）とユーザー自動プロビジョニング（SCIM）。</dd></div>\n<div class=\"gterm\"><dt>IAM（AWS）/ Entra ID（Microsoft）</dt><dd>クラウドのID・アクセス管理。ルート選択時に既存のIDシステムを継承できるかが効く。</dd></div>\n<div class=\"gterm\"><dt>subprocessor（再処理者）</dt><dd>business associateがさらに使う下請け。データ経路上の全員が規制対象になりうる。</dd></div>\n<div class=\"gterm\"><dt>procurement（調達）</dt><dd>何を買う・使うかの企業の意思決定。社内レジデンシー方針は工学でなく調達の問題。</dd></div>\n<div class=\"gterm\"><dt>first-party / CSP経由</dt><dd>Anthropic直（first-party）と、AWS/GCP/Azure経由（CSP-mediated）。後者は新機能が数週間遅れる傾向。</dd></div></dl>\n  </section><section>\n    <h2 id=\"tb-16\">予想問題（規制・コンプライアンス特化・日英）</h2>\n    <p>この分野に絞った想定問題です。全8問。選択肢をクリックし「解答と解説を表示」で正答と日英の詳細解説を確認してください。</p>\n    <div class=\"exam-tip\">学習用の想定問題であり、実際の試験問題ではありません。規制対応の可否・範囲は変化します。実務では Anthropic 公式ドキュメント / Trust Center で最新情報を確認してください。</div>\n    \n<div class=\"kc\" data-kc=\"reg-q1\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q2\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q3\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q4\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q5\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q6\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q7\"></div>\n\n<div class=\"kc\" data-kc=\"reg-q8\"></div>\n  </section>",
  "checks": {
    "reg-q1": {
      "question": "ある医療提供者は、特定のBedrock構成を対象とすることが確認済みの署名済みBAAをAWSと保有している。あるエンジニアは「PHIの流れをより制御するため」直接Anthropic APIへ移り新BAAを交渉すると提案。別の者は米国リージョンでの展開だけで既にHIPAAを満たすと言う。正しい推論はどれか。",
      "choices": [
        {
          "key": "A",
          "html": "新BAA付きの直接APIを使う。PHIをより制御できる。"
        },
        {
          "key": "B",
          "html": "AWS Bedrockに留まる：既存の確認済みBAAがこの特定構成を既に対象とし、他のトレードオフより先にコンプライアンスリスクを排除する。新BAAは利益なく調達を遅らせ、米国リージョンだけではHIPAAを満たさない（使用構成の対象性が肝心。ベータ機能は原則対象外）。"
        },
        {
          "key": "C",
          "html": "どちらでもよい。HIPAAは米国データレジデンシーのみで決まる。"
        },
        {
          "key": "D",
          "html": "コンシューマ版Claude.aiを使う。最速で導入できる。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>HIPAAは「使用中の構成にBAAが適用されているか」で決まり、レジデンシー単独（C）でも“制御感”（A）でもない。既にBedrock構成で確認済みBAAがあるので、それが他のどのトレードオフよりも先にコンプライアンスリスクを排除する。新BAAの交渉（A）は、既に確認済みの経路に対しコンプライアンス上の利益なく調達の遅延を足すだけ。米国リージョンに置くだけ（C）ではBAAが無ければ非準拠。コンシューマ版（D）は監査を自社で完結できず、そもそも規制レビューで最も引っかかる。なおBAAがあってもベータ機能は原則対象外。</p>"
    },
    "reg-q2": {
      "question": "ある法律事務所の法務責任者は、秘匿特権のある文書に触れるAIツールは、事務所が完全な監査記録をエンドツーエンドで提出できる形で動くことを要求する。Claude for Work Enterpriseは管理統制と監査ログを提供する。正しい推奨はどれか。",
      "choices": [
        {
          "key": "A",
          "html": "Claude for Work Enterprise。SSOと監査ログを足すため。"
        },
        {
          "key": "B",
          "html": "事務所自身のアプリと承認済みゲートウェイの背後の直接API/SDK、SSOと全リクエストのログで、事務所が監査証跡をエンドツーエンドで所有する——秘匿特権は誰が記録を所有するかで決まり、データレジデンシーでは決まらない。"
        },
        {
          "key": "C",
          "html": "AWS Bedrock。地域データ処理が秘匿特権を満たすため。"
        },
        {
          "key": "D",
          "html": "コンシューマ版Claude.ai Pro。弁護士に最も簡単なため。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>秘匿特権の決め手は「監査証跡を誰が所有するか」であって、データの置き場所（residency）ではない。Enterprise（A）は管理統制と監査ログを足すが、証跡がAnthropic側インフラに残るため事務所が“完全所有”できるとは限らない。正解は、事務所自身のアプリ＋承認済みゲートウェイ背後のAPI/SDK、SSO、全リクエストのログで、事務所が端から端まで証跡を握る形（B）。Bedrock（C）はレジデンシーの話で論点がずれる。コンシューマ版（D）は監査を自社完結できず論外。</p>"
    },
    "reg-q3": {
      "question": "あるヨーロッパの展開は個人データをEU域内に保たねばならないが、品質監視のため顧客の会話全体（氏名・口座情報）を別リージョンの第三者分析サービスに送っている。DPO（データ保護責任者）がGDPRの観点で反対する。最も直接対処する変更はどれか。",
      "choices": [
        {
          "key": "A",
          "html": "会話が分析されうる旨をプライバシーポリシーに1行加える。"
        },
        {
          "key": "B",
          "html": "データ最小化を適用する：個人データをEU境界を出る前にredact/仮名化し、処理・リージョンを対象管轄に固定し、監視に必要な分だけ保持する。"
        },
        {
          "key": "C",
          "html": "分析サービスへの転送時にデータを暗号化する。"
        },
        {
          "key": "D",
          "html": "分析側の保持を5年から3年に短縮する。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>GDPRの問題の本質は「目的に必要以上の個人データを、境界の外へ送っている」こと。境界を出る前にredact/仮名化する（データ最小化を設計に落とす）と、監視は非識別化データで機能しつつ個人データは域外に出ない。ポリシー追記（A）は“通知”であって最小化ではない。転送時暗号化（C）は経路を守るが、到達先での処理は守らない。保持短縮（D）は露出期間を縮めるが露出そのものは減らない。リージョン固定と併せるのが定石。</p>"
    },
    "reg-q4": {
      "question": "ある米国連邦民生機関のワークロードは、要求されるインパクトレベルでのFedRAMP認可を必要とする。正しい記述はどれか。",
      "choices": [
        {
          "key": "A",
          "html": "データが米国内に留まる限り、米国リージョンの商用ルートなら何でもよい。"
        },
        {
          "key": "B",
          "html": "要求インパクトレベル以上で認可された環境（例：Claude for Government / Bedrock GovCloud / Vertex Assured Workloads）を使い、そのルートが提供するモデルを確認する。認可された政府環境はモデルの到達が遅れるため。"
        },
        {
          "key": "C",
          "html": "最良の能力のため直接APIで最新モデルを使う。"
        },
        {
          "key": "D",
          "html": "FedRAMPは暗号化だけの話なので、TLSを有効にすれば十分。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>FedRAMPは「認可されたクラウド環境で、要求インパクトレベル以上」で動かすことが要件。米国内に置くだけ（A）や暗号化だけ（D）では満たさない。認可環境の例はC4G・Bedrock GovCloud・Vertex Assured Workloads。ただし政府環境は最新モデルの到達が遅れる（model lag）ため、そのルートが必要なモデルを提供しているか確認が要る。最新モデルを直接APIで（C）は認可環境外なので不可。</p>"
    },
    "reg-q5": {
      "question": "ある銀行のCIOは、規制対象ワークロードにはAWSのみを承認している。あるアーキテクトは、このユースケースには技術的にVertex AIが優れているとして使いたい。何が判断を駆動すべきか。",
      "choices": [
        {
          "key": "A",
          "html": "技術的優位。ここで最も性能が良いのでVertex AIを選ぶ。"
        },
        {
          "key": "B",
          "html": "承認CSPリスト：AWSルートを使う。社内のデータレジデンシー/ベンダー方針は、技術能力に関わらず非承認CSPを除外するから——これは調達であって工学ではない。"
        },
        {
          "key": "C",
          "html": "両方でPoCを行い、レイテンシで決める。"
        },
        {
          "key": "D",
          "html": "CIOの方針を覆すため取締役会にエスカレーションする。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>社内のレジデンシー/ベンダー方針は、承認CSPリスト外を技術能力に関わらず除外する。これは調達（procurement）の意思決定であって工学の問題ではない。正解はCIOが承認済みのAWSルート。技術的優位（A）やPoCのレイテンシ（C）は、承認リストという上位の制約の後の話。方針を覆すエスカレーション（D）は、まず承認済みの選択肢で解ける問題に対して過剰かつ筋違い。</p>"
    },
    "reg-q6": {
      "question": "規制業界の制約がエントリーポイント/ルート選択をどう形づくるべきか、正しく捉えている記述の2つはどれか。（2つ選択）",
      "choices": [
        {
          "key": "A",
          "html": "HIPAA・GDPR・FedRAMP・秘匿特権などの制約は、コスト・使い勝手・構築の手間が議論に入る前に選択肢を除外する。"
        },
        {
          "key": "B",
          "html": "コンシューマ版Claude.aiは規制レビューで最も落ちやすいエントリーポイントで、ログ・保持・ID統制を備えたパートナー承認ゲートウェイ背後のAPI/SDKはたいてい通る。"
        },
        {
          "key": "C",
          "html": "米国リージョンを使えば、HIPAA・GDPR・FedRAMPはすべて自動的に満たされる。"
        },
        {
          "key": "D",
          "html": "モデルはどのルートでも同じ挙動なので、コンプライアンスがルート選択に影響することはない。"
        },
        {
          "key": "E",
          "html": "ある構成で署名したBAAは、他のすべての構成とすべてのベータ機能を自動的に対象にする。"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "<p>Aは規制制約の“順序”の核心：好みより先に選択肢を消す。Bは通りやすい/落ちやすい形の定石（自社ゲートウェイ背後のAPI/SDKは通り、コンシューマ版Claude.aiは落ちやすい）。Cは誤り——リージョンだけでは各規制を満たさない（BAA・認可環境・データ最小化などが別途要る）。Dは誤り——モデル挙動は同じでも、課金先・認証・リージョン・契約が変わり、コンプライアンスはまさにルート選択を左右する。Eは誤り——BAAは構成ごとで、ベータ機能は原則対象外。</p>"
    },
    "reg-q7": {
      "question": "設計中、規制業界の制約をステークホルダーにどう伝えるかを最もよく表す実践はどれか。",
      "choices": [
        {
          "key": "A",
          "html": "設計を遅らせないため、セキュリティレビューまで持ち出さずに待つ。"
        },
        {
          "key": "B",
          "html": "制約が選択肢を除外する設計会話のその地点で支配する制約を名指しし、コストや好みより先に制約に選択肢を消させる——早期に表面化させる方が、監査で発覚するよりはるかに安い。"
        },
        {
          "key": "C",
          "html": "まず最安ルートを選び、求められたら後からコンプライアンスを足す。"
        },
        {
          "key": "D",
          "html": "モデルの安全訓練にコンプライアンスを自動で任せる。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>制約は、それが選択肢を除外するまさにその地点で名指しし、コストや好みより先に選択肢を消させるのが正しい（M1§14／M3の考え方）。早期に表面化させる方が、監査で発覚して作り直すより圧倒的に安い。レビューまで待つ（A）・後付け（C）は、最も高くつく監査時点に問題を先送りする。モデルの安全訓練（D）は広範な危害を減らすがデプロイ固有の規制ルールは強制しない（Claudeは与えられていないルールを強制できない）。</p>"
    },
    "reg-q8": {
      "question": "「データレジデンシー」と「BAA」の違いを最も正確に説明しているのはどれか。",
      "choices": [
        {
          "key": "A",
          "html": "同じものを別の言い方にしただけ。"
        },
        {
          "key": "B",
          "html": "データレジデンシーはデータがどこで処理・保存されるか（ログ・キャッシュ含む）の話。BAAはHIPAA下で、ベンダーがcovered entityのためにPHIを処理することを許す契約。リージョンを固定してもBAAが無ければ非準拠になりうるし、その逆もある。"
        },
        {
          "key": "C",
          "html": "BAAはGDPRだけ、レジデンシーはHIPAAだけに関係する。"
        },
        {
          "key": "D",
          "html": "どちらも純粋に技術設定で、契約的要素はない。"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "<p>データレジデンシーは「場所」（ログ・キャッシュのコピー含む）、BAAは「契約」（HIPAA下でPHI処理を許す）。この2つは別軸で、リージョンを固定してもBAAが無ければHIPAA非準拠になりうる。Cは対応があべこべ（BAAはHIPAA、レジデンシーはGDPR等で特に問われる）。Dは誤り——BAA/DPAはまさに契約要素。両者を切り分けて考えることが、規制問題を正しく解く鍵。</p>"
    }
  }
};
})();
