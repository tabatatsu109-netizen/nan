/* ============================================================
   GRANDE FC — DATA.JS
   ============================================================
   CMS化予定データ:
     NEWS_DATA      → ニュース記事
     ACTIVITY_DATA  → 活動紹介カード
     RESULT_DATA    → 試合結果
     PLAYER_DATA    → 選手プロフィール

   テンプレートカスタマイズ用データ:
     CATEGORY_DATA  → カテゴリー情報
     VOICE_DATA     → 保護者・OBの声
     PARTNER_DATA   → パートナー企業
     RECRUIT_DATA   → 選手募集情報
     EXCHANGE_DATA  → 交流プロジェクト
   ============================================================ */

/* ── CMS化予定 ─────────────────────────────────────────────── */

/** @cms ニュース記事 */
const NEWS_DATA = [
  { date: "2025.07.12", title: "U-15 県大会ベスト8進出のご報告" },
  { date: "2025.07.05", title: "8月・9月の体験練習スケジュールを公開しました" },
  { date: "2025.06.28", title: "地域清掃ボランティア活動を実施しました" },
  { date: "2025.06.20", title: "【U-12】フレンドリーマッチ 参加チーム募集中" },
  { date: "2025.06.10", title: "スペシャルゲストコーチによる特別練習を開催" },
];

/** @cms 活動紹介 */
const ACTIVITY_DATA = [
  {
    tag: "TRAINING",
    title: "日々の練習",
    desc: "テクニック・戦術・フィジカルをバランスよく積み上げます。週3〜4回の練習で、着実に力をつけていきます。",
    img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80&auto=format&fit=crop"
  },
  {
    tag: "MATCH",
    title: "試合・大会",
    desc: "県リーグ・カップ戦・招待大会に積極的に参加。実戦を通じて大きく成長します。",
    img: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80&auto=format&fit=crop"
  },
  {
    tag: "CAMP",
    title: "合宿",
    desc: "年1〜2回の合宿で、チームの絆を深めます。集中した環境での練習は飛躍のきっかけになります。",
    img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80&auto=format&fit=crop"
  },
  {
    tag: "COMMUNITY",
    title: "地域イベント",
    desc: "地元祭りへの参加・清掃活動・小学校訪問など。サッカーを通じて地域に貢献する姿勢を育てます。",
    img: "https://images.unsplash.com/photo-1551958219-acbc9e98ecb4?w=800&q=80&auto=format&fit=crop"
  }
];

/** @cms 試合結果 ※将来的にAPIで取得 */
const RESULT_DATA = [
  { date: "7/12", competition: "県リーグ U-15", home: "GRANDE FC", score: "3-1", away: "FC East", result: "win" },
  { date: "7/06", competition: "招待大会 決勝", home: "GRANDE FC", score: "2-2", away: "北星JY", result: "draw" },
  { date: "6/29", competition: "県リーグ U-12", home: "南部FC", score: "0-4", away: "GRANDE FC", result: "win" },
];

/** @cms 選手プロフィール ※将来的にDBで管理 */
const PLAYER_DATA = [
  { name: "山田 太郎", pos: "MF", category: "U-15", comment: "チームのために走り続けます。" },
  { name: "鈴木 花子", pos: "FW", category: "U-12", comment: "毎試合全力でゴールを狙います。" },
];

/* ── テンプレートカスタマイズ用データ ────────────────────── */

/** 交流プロジェクト（編集可能） */
const EXCHANGE_DATA = [
  {
    icon: "🤝",
    title: "クラブ間交流",
    desc: "他クラブとの定期的な交流戦。様々なスタイルのサッカーを体験し、視野を広げます。"
  },
  {
    icon: "🏘️",
    title: "地域貢献活動",
    desc: "清掃活動・お祭りへの参加・地域行事のサポートを通じて、選手が地域の一員であることを学びます。"
  },
  {
    icon: "🎓",
    title: "小学校訪問",
    desc: "上のカテゴリの選手が小学校を訪問。後輩に技術を教えることで、自分自身も成長します。"
  }
];

/** カテゴリー（編集可能） */
const CATEGORY_DATA = [
  {
    badge: "U-15",
    title: "ジュニアユース",
    age: "中学1年生〜3年生",
    desc: "県リーグを中心に、競争レベルの高い環境で技術・戦術・メンタルを磨きます。進路サポートも充実。",
    tags: ["週4回練習", "県リーグ参戦", "進路相談"],
    img: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&q=80&auto=format&fit=crop"
  },
  {
    badge: "U-12",
    title: "ジュニア",
    age: "小学4年生〜6年生",
    desc: "ボールを好きになることが一番。技術の基礎を楽しみながら身につける、育成に特化したカテゴリです。",
    tags: ["週3回練習", "フレンドリーマッチ", "楽しく成長"],
    img: "https://images.unsplash.com/photo-1551958219-acbc9e98ecb4?w=600&q=80&auto=format&fit=crop"
  },
  {
    badge: "SCHOOL",
    title: "サッカースクール",
    age: "小学1年生〜3年生",
    desc: "未経験でも安心。運動の楽しさ・サッカーの基本を、遊びを交えながら学びます。",
    tags: ["週1〜2回", "未経験歓迎", "少人数指導"],
    img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&q=80&auto=format&fit=crop"
  }
];

/** 保護者・OBの声（編集可能） */
const VOICE_DATA = [
  {
    text: "息子がこんなに毎日サッカーを楽しみにするようになるとは思いませんでした。コーチの方々が子どもたちをとても温かく見守ってくださっています。",
    name: "田中 様",
    role: "U-12 保護者",
    emoji: "👩"
  },
  {
    text: "未経験で入りましたが、すぐに馴染めました。仲間と一緒に成長する喜びを毎週感じています。中学校からも続けるつもりです。",
    name: "K.S. くん",
    role: "U-12 スクール生（小3）",
    emoji: "⚽"
  },
  {
    text: "GRANDE FCで過ごした3年間は本当に宝物です。仲間との絆、コーチからの言葉、全てが今の自分を作っています。高校でも頑張ります！",
    name: "渡辺 様",
    role: "U-15 OB（現 強豪高校所属）",
    emoji: "🏆"
  },
  {
    text: "保護者同士のコミュニティも温かく、子どもだけでなく親も楽しい場所です。地域の行事にも積極的に参加していて、クラブ全体が家族みたいです。",
    name: "佐藤 様",
    role: "U-15 保護者",
    emoji: "👨"
  },
  {
    text: "娘は最初は人見知りで心配でしたが、今はチームのムードメーカー。サッカーを通じて自信がついたと感じています。本当にありがとうございます。",
    name: "山本 様",
    role: "スクール 保護者",
    emoji: "👩"
  },
  {
    text: "練習の質が高く、コーチのサッカーIQが素晴らしい。子どもの成長速度が目に見えて分かります。進路相談も丁寧にしていただきました。",
    name: "中村 様",
    role: "U-15 保護者",
    emoji: "👨"
  }
];

/** 選手募集情報（編集可能） */
const RECRUIT_DATA = {
  heading: "一緒に、<em>サッカーを楽しもう</em>。",
  message: "未経験者・初心者も大歓迎。大切なのは、サッカーが好きという気持ちだけです。まずは体験練習に来てみてください。きっと仲間ができます。",
  info: [
    { label: "対象学年", val: "小学1年生〜中学3年生" },
    { label: "練習日", val: "火・木・土・日（カテゴリにより異なる）" },
    { label: "練習場所", val: "○○市立○○公園グラウンド 他" },
    { label: "体験参加", val: "随時受付・無料・用具不要" },
    { label: "月会費", val: "スクール 3,000円 / ジュニア 5,000円 / JY 7,000円" },
  ],
  note: "※ 体験練習は保護者の方と一緒にお越しください。費用・用具は一切不要です。"
};

/** パートナー企業（編集可能） */
const PARTNER_DATA = [
  { icon: "👟", name: "○○スポーツ", cat: "オフィシャルスポーツパートナー" },
  { icon: "🏥", name: "○○整骨院", cat: "オフィシャルメディカルパートナー" },
  { icon: "🍱", name: "○○フード", cat: "オフィシャル栄養パートナー" },
  { icon: "📸", name: "○○写真館", cat: "オフィシャルフォトパートナー" },
  { icon: "🚌", name: "○○交通", cat: "オフィシャル輸送パートナー" },
  { icon: "🏗️", name: "○○建設", cat: "サポーティングカンパニー" },
  { icon: "💈", name: "○○理容室", cat: "地域サポーター" },
  { icon: "🍜", name: "○○食堂", cat: "地域サポーター" },
];
