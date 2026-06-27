const helpItems = [
  {
    title: '1. アイコンを用意する',
    body: [
      'リソースパックのアイコンにする画像を用意します．',
      'PNG/JPEG/WebP など一般的な形式に対応しており，アプリが自動的にPNGへ変換します．',
      '縦横比が1:1になるようにしてください（例：512×512px，1024×1024px）．',
    ],
    img: '/help1.png',
  },
  {
    title: '2. BGMを用意する',
    body: [
      '追加するBGMを用意します．',
      'OGG/MP3/WAV/FLAC/M4A/AAC に対応しており，アプリが自動的にOGGへ変換します．',
      '複数のBGMを追加した場合，マイクラの仕様によりランダムに再生されます．',
    ],
    img: '/help2.png',
  },
  {
    title: '3. プロジェクトを作成する',
    body: [
      'プロジェクトとはリソースパック作成時の情報（名前・説明・アイコン等）をブラウザ内に保存するための機能です．',
      '一度作成したリソースパックに追加でBGMを設定したい時に，ゼロから設定し直す必要がなくなります．',
      '※ブラウザのデータを削除すると，保存したプロジェクトの情報もすべて失われます．',
    ],
    img: '/help3.png',
  },
  {
    title: '4. プロジェクトを編集する',
    body: ['プロジェクト一覧から編集ボタンを押すと，作成するリソースパックの設定を編集できます．'],
    img: '/help4.png',
  },
  {
    title: '5. リソースパックの名前を入力する',
    body: ['空欄だと作成できません．', '安全のため半角英数字にすることをお勧めします．'],
    img: '/help5.png',
  },
  {
    title: '6. リソースパックの説明を入力する',
    body: ['空欄だと作成できません．', '安全のため半角英数字にすることをお勧めします．'],
    img: '/help6.png',
  },
  {
    title: '7. リソースパックのアイコンを選択する',
    body: ['用意しておいたアイコン画像を選択してください．クリックまたはドロップで選択できます．'],
    img: '/help7.png',
  },
  {
    title: '8. BGMを選択する',
    body: [
      '用意しておいたオーディオファイルを選択してください．クリックまたはドロップで追加できます．',
      '複数追加した場合，BGMはランダムに再生されます（マイクラの仕様）．',
    ],
    img: '/help8.png',
  },
  {
    title: '9. BGMの音量を設定する',
    body: [
      '100%がデフォルトの音量です．',
      '音量が大きすぎる場合は下げてください．',
      '※大きすぎると効果音がかき消されます．',
    ],
    img: '/help9.png',
  },
  {
    title: '10. バージョンを設定する',
    body: [
      'プレイするマイクラのバージョンに合わせてください．',
      '違うバージョンを指定すると，リソースパック選択時に警告が表示される場合があります．',
    ],
    img: '/help10.png',
  },
  {
    title: '11. 保存する',
    body: ['ヘッダー右のフロッピーディスクアイコンを押すとプロジェクトを保存できます．'],
    img: '/help11.png',
  },
  {
    title: '12. 作成する',
    body: [
      '「作成する」ボタンを押すと，設定内容に不備がなければZIPファイルが自動でダウンロードされます．',
    ],
    img: '/help12.png',
  },
  {
    title: '13. エラーについて',
    body: [
      '設定に不備があるとエラーが表示されます．',
      '不備がないのにエラーが発生する場合や，見慣れないエラーが表示された場合は開発者にお知らせください．',
    ],
    img: '/help13.png',
  },
]

export function HelpPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>ヘルプ</h1>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          リソースパックの作成方法と，作成時の注意点を説明します．
        </p>
      </div>

      <div className="space-y-8">
        {helpItems.map((item) => (
          <section key={item.title}>
            <div
              className="rounded-xl border p-5 mb-3"
              style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <h2 className="font-semibold mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h2>
              <ul className="space-y-1">
                {item.body.map((line, i) => (
                  <li key={i} className="text-sm flex gap-2" style={{ color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-primary)' }}>·</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              <img src={item.img} alt={item.title} className="w-full object-cover" loading="lazy" />
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
