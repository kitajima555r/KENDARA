(function () {
  const MAJOR_ARCANA = [
    { num: 0, name: '愚者', keyword: '新しい始まり・冒険', readings: {
      人生: '新しいサイクルの幕開けを告げているのかもしれません。常識や周囲の目にとらわれず、心が惹かれる方へ一歩を踏み出すとき。失敗を恐れず動いてみると、思いがけない道が開けていくかも。',
      恋愛: '自由で純粋な恋の予感があるのかもしれません。計算や過去のパターンを手放して素直な気持ちで飛び込むと、ときめく出会いや進展が訪れるかも。肩の力を抜いて向き合ってみて。',
      仕事: '未経験の分野やゼロからの挑戦に、追い風が吹いているのかも。今は慎重さより好奇心を優先するときかもしれません。枠を越えた発想が、新しい可能性につながりそうです。',
      一般: '何かが新しく始まる予感がありそう。恐れや迷いを手放して軽やかに一歩を踏み出すと、未知の扉が開くかもしれません。自由な心が運を呼んでくれそうです。' } },
    { num: 1, name: '魔術師', keyword: '創造・意志の力', readings: {
      人生: 'あなたの意志が現実を動かす力を持つときなのかもしれません。望みを曖昧なままにせず明確に描くと、必要な力や縁が自然と引き寄せられていくかも。',
      恋愛: '自分から働きかけることで、関係が動き出すのかもしれません。魅力を素直に発揮すると、相手の心に届きそう。駆け引きより、誠実で主体的な一歩が実を結ぶかも。',
      仕事: '才能とアイデアを形にする好機かもしれません。受け身でなく自ら動き出すと、計画が着実に進んでいきそう。自信を持って手を挙げてみて。',
      一般: '必要なものは、もう揃っているのかもしれません。あとは「やる」と決めるだけかも。意志の力が味方になって、望みを現実へ近づけてくれそうです。' } },
    { num: 2, name: '女教皇', keyword: '直感・神秘', readings: {
      人生: '答えは外ではなく、あなたの内側にあるのかもしれません。急いで動くより静かに自分と向き合う時間が、進むべき道を照らしてくれそうです。',
      恋愛: '言葉にならない心の機微を大切にするときかも。焦って動くより、相手の本心や自分の直感にそっと耳を澄ませてみて。秘めた想いが静かに育っているのかもしれません。',
      仕事: '表に出ていない情報や本質を見抜く力が高まっているのかもしれません。派手に動くより、冷静に観察して判断するのが良さそうです。',
      一般: '直感が冴えるときなのかも。騒がしさから離れて心を静めると、本当の答えが浮かんでくるかもしれません。内なる声を信じてみて。' } },
    { num: 3, name: '女帝', keyword: '豊かさ・母性', readings: {
      人生: '実りと恵みのときなのかもしれません。自分や周囲を慈しんで心を満たすほど、豊かさが育っていきそう。受け取ることを自分に許してあげて。',
      恋愛: '愛情が花開くときなのかも。与えるだけでなく受け取り上手になって素直に甘えると、関係が温かく深まっていきそうです。',
      仕事: '創造性が実を結ぶ時期かもしれません。丁寧に育ててきたものが形になって、評価や成果につながるかも。発想を惜しまず表現してみて。',
      一般: '豊かさと愛に恵まれそうなとき。美しいものや自然に触れて心と暮らしを満たすと、さらに良い流れが巡ってくるかもしれません。' } },
    { num: 4, name: '皇帝', keyword: '権威・安定', readings: {
      人生: '土台を固めるときなのかもしれません。責任から逃げず自ら舵を取ると、揺るがない基盤が築かれていきそう。覚悟が道を定めてくれるかも。',
      恋愛: '誠実さと安定が鍵になりそうです。曖昧な態度を避けてしっかり向き合う姿勢が、信頼と確かな絆を育ててくれるかもしれません。',
      仕事: 'リーダーシップを発揮する好機かもしれません。計画性と決断力をもって臨むと、物事が着実に前進しそう。自信を持って進んでみて。',
      一般: '自分の人生の主導権を握るときなのかも。秩序やルールを整えることが、あなたを守り、安定へと導いてくれそうです。' } },
    { num: 5, name: '教皇', keyword: '伝統・教え', readings: {
      人生: '信頼できる導きに従うときなのかもしれません。先人の知恵や道徳が、迷いの中に指針を与えてくれそう。基本に立ち返ると道が定まるかも。',
      恋愛: '誠実で正統な関係が実りそうなとき。信頼を一歩ずつ積み重ねると、周囲にも祝福されるような絆を育てていけるかもしれません。',
      仕事: '経験者の助言や既存の仕組みが力になりそうです。奇をてらわず基本に忠実に進めると、信用と着実な成果を得られるかも。',
      一般: '学びと導きのときなのかもしれません。信頼できる人に相談すると、進む道が見えてくるかも。素直に受け止める心が幸運を呼んでくれそうです。' } },
    { num: 6, name: '恋人', keyword: '愛・選択', readings: {
      人生: '大切な選択を迫られるときなのかもしれません。損得ではなく心が本当に喜ぶ方を選ぶと、後悔が少なくなりそう。自分の価値観に正直になってみて。',
      恋愛: '心が深く通い合う予感があるのかも。想いを素直に伝えると、関係が大きく前進しそうです。ためらいを手放してみて。',
      仕事: '協力やパートナーシップが鍵になりそうです。価値観の合う相手と手を組むと、一人では届かない成果が生まれるかもしれません。',
      一般: '心に従う選択のときなのかも。頭で考えすぎず惹かれる方を選べば、きっと間違いないはず。縁と調和に恵まれそうな時期です。' } },
    { num: 7, name: '戦車', keyword: '勝利・決意', readings: {
      人生: '力強く前進するときなのかもしれません。迷いを断ち切って意志を貫くと、目標に向かって着実に進んでいけそう。今は攻めの姿勢が運を開くかも。',
      恋愛: '積極的な行動が実を結びそうなとき。待つより、ためらわず気持ちを示すことで、望む関係を引き寄せられるかもしれません。',
      仕事: '勢いに乗って突き進む好機かもしれません。目標に集中して行動すると、障害を越えて大きく前進できそう。スピードが味方になるかも。',
      一般: '決意と行動が道を開くときなのかも。迷わず前へ進めば、努力が良い結果につながりそうです。自分の意志を信じてみて。' } },
    { num: 8, name: '力', keyword: '勇気・忍耐', readings: {
      人生: '内なる強さを信じるときなのかもしれません。力ずくでなく柔らかく粘り強い心が、困難をゆっくり乗り越えさせてくれそう。あなたには十分な強さがあるはずです。',
      恋愛: '焦らず相手を受け入れる優しさが鍵かも。感情に振り回されず穏やかに接すると、揺るがない信頼と愛情が育っていきそうです。',
      仕事: '粘り強さが成果を生むときかもしれません。すぐ結果が出なくても、落ち着いて地道に取り組むと、やがて壁を越えられそうです。',
      一般: '優しさと忍耐が力になるときなのかも。焦らず、自分も相手も責めずに。穏やかな勇気が、状況を良い方へ導いてくれそうです。' } },
    { num: 9, name: '隠者', keyword: '内省・知恵', readings: {
      人生: 'いったん立ち止まって内面を見つめるときなのかもしれません。孤独を恐れず自分と向き合うと、表面的でない本当の指針が見えてくるかも。',
      恋愛: '焦らず距離感を見極めるときなのかも。一人で過ごす静かな時間が、相手への気持ちや本心をはっきりさせてくれそうです。',
      仕事: 'じっくり考え本質を探るときかもしれません。派手な動きより、深い思索と準備が、後の成果を支えてくれそう。急がば回れかもしれません。',
      一般: '静かに自分を見つめるときなのかも。慌てず内側を整えると、答えが心の奥から現れてくるかもしれません。孤独は味方になりそうです。' } },
    { num: 10, name: '運命の輪', keyword: '変化・循環', readings: {
      人生: '運命が大きく動き出すときなのかもしれません。流れの変化に抗わず受け入れると、思いがけない好転や展開が訪れるかも。波に身を委ねてみて。',
      恋愛: '巡り合わせが変わるときなのかも。新しい出会いや転機が訪れそう。変化を前向きに迎えると、縁が良い方へ回り始めるかもしれません。',
      仕事: 'チャンスが巡ってくるときかもしれません。流れを読んで機会を逃さなければ、状況が一気に好転しそう。タイミングが鍵になるかも。',
      一般: '変化の波が来るときなのかも。巡る運命に逆らわず流れに乗ると、運が開けていきそうです。感謝の心が、さらに良い循環を呼んでくれるかもしれません。' } },
    { num: 11, name: '正義', keyword: '公平・真実', readings: {
      人生: '公正な判断が問われるときなのかもしれません。感情に流されず道理を大切にすると、物事が正しく整っていきそうです。',
      恋愛: '誠実さと対等な関係が鍵になりそう。嘘や曖昧さを手放すと、健やかでバランスのとれた絆が築けるかもしれません。',
      仕事: '筋を通す姿勢が信頼を生むときかも。公平に誠実に対応すると、正当な評価と安定した成果につながりそうです。',
      一般: '真実とバランスのときなのかもしれません。誠実でいることが運気を安定させてくれそう。公平な心で判断すると、物事が収まるかも。' } },
    { num: 12, name: '吊るされた男', keyword: '見直し・犠牲', readings: {
      人生: 'あえて立ち止まるときなのかもしれません。今は無理に進まず視点を変えてみると、見えなかった道が現れてくるかも。',
      恋愛: '今は待ちの時期なのかもしれません。焦って動くより相手を思いやって見守ると、やがて状況が良い方へ動き出しそうです。',
      仕事: '今は耐えて力を蓄えるときかも。すぐの結果を求めず見方を変えると、思わぬ突破口につながるかもしれません。',
      一般: '見方を変えるときなのかもしれません。手放して受け入れると、新しい気づきや次のステップが訪れそう。焦らず流れに身を任せてみて。' } },
    { num: 13, name: '死神', keyword: '終わりと始まり', readings: {
      人生: '一つの区切りを迎えるときなのかもしれません。古いものを手放す勇気が、新しい再生への扉を開いてくれそう。終わりを恐れないで。',
      恋愛: '関係の転換点なのかもしれません。執着や過去の形を手放すと、より良い段階へ生まれ変われるかも。終わりは新しい始まりなのかもしれません。',
      仕事: '区切りと刷新のときなのかも。終わらせるべきことを終わらせると、停滞が解けて新たな展開が始まりそうです。',
      一般: '終わりは始まりなのかもしれません。手放した先に再生が待っていそう。変化を受け入れて前を向くときなのかも。' } },
    { num: 14, name: '節制', keyword: 'バランス・調和', readings: {
      人生: '調和を取り戻すときなのかもしれません。極端に走らず中庸を保つと、心身が穏やかに整っていきそうです。',
      恋愛: '無理のない自然体が鍵かも。お互いに歩み寄って心地よい距離を保つと、穏やかで長続きする関係が育ちそうです。',
      仕事: '配分と協調が成果を生むときかもしれません。焦らず周囲とバランスを取って進めると、物事がスムーズに運びそうです。',
      一般: 'ほどよさが幸運を呼ぶときなのかも。やりすぎず心身の調和を大切にすると、穏やかな流れに乗っていけそうです。' } },
    { num: 15, name: '悪魔', keyword: '誘惑・執着', readings: {
      人生: '自分を縛るものに気づくときなのかもしれません。依存や執着を自覚できると、そこから自由になる一歩を踏み出せるかも。鎖は自分で外せそうです。',
      恋愛: '情熱か執着かの見極めが鍵かも。その関係が本当に心を満たすものか、冷静に見つめ直すときなのかもしれません。惰性や束縛に少し注意を。',
      仕事: '目先の誘惑や安易な道に、少し注意が必要かも。惰性や過度な欲を手放すと、本来の力を取り戻せそうです。足元を見つめ直してみて。',
      一般: '執着を手放すときなのかもしれません。自分を縛るものに気づくと、心が軽くなりそう。本当に必要か、落ち着いて見極めてみて。' } },
    { num: 16, name: '塔', keyword: '崩壊・覚醒', readings: {
      人生: '価値観が揺らぐときなのかもしれません。思いがけない変化も、より確かな土台を築き直すための転機なのかも。崩れた先に真実が見えてきそうです。',
      恋愛: '関係に衝撃が走るときなのかもしれません。表面的なものが崩れることで、かえって本音や本当の絆が見えてくるかも。恐れず向き合ってみて。',
      仕事: '予想外の変動が起こるときかも。古い枠組みが壊れても、それは再構築のチャンスなのかもしれません。変化を拒まず新しい形を築いてみて。',
      一般: '衝撃的な変化のときなのかもしれません。崩れることで、見えなかった本質が明らかになるのかも。変化を恐れず受け止めてみて。' } },
    { num: 17, name: '星', keyword: '希望・癒し', readings: {
      人生: '希望の光が差すときなのかもしれません。未来を信じて歩むと、傷が癒え願いが少しずつ形になっていきそう。穏やかな楽観が導いてくれるかも。',
      恋愛: '理想的な縁への期待が高まるときなのかも。純粋で前向きな気持ちが、優しく温かな関係や癒される出会いを引き寄せてくれそうです。',
      仕事: '展望が開けるときかもしれません。目先にとらわれず長期的なビジョンを描くと、着実に理想へ近づいていけそうです。',
      一般: '希望と癒しのときなのかも。未来を信じる心が幸運を呼んでくれそうです。心身を休めて、前向きな光を見つめて過ごしてみて。' } },
    { num: 18, name: '月', keyword: '曖昧・潜在意識', readings: {
      人生: '先が見えにくいときなのかもしれません。不安に飲まれず直感を頼りに一歩ずつ進むと、やがて霧が晴れてくるかも。',
      恋愛: '曖昧さや不安が揺らぐときなのかも。思い込みや疑いを手放して、相手の本心を静かに見極めてみて。焦らず心を落ち着けるのが良さそうです。',
      仕事: '不確実さの中にあるときかもしれません。焦って決めず情報を丁寧に見極めて進むのが良さそう。見えない部分に少し注意を。',
      一般: '迷いと不安のときなのかも。はっきりしない状況でも直感を信じて進むと、やがて答えが見えてきそう。不安は一時的なものかもしれません。' } },
    { num: 19, name: '太陽', keyword: '成功・喜び', readings: {
      人生: '明るい幸運に満ちるときなのかもしれません。素直に喜びを受け取ると、あふれる生命力と前向きさが、人生を良い方へ広げてくれそうです。',
      恋愛: '喜びと祝福に包まれるときなのかも。飾らない笑顔と素直な心が、幸せで実り豊かな関係を引き寄せてくれそうです。',
      仕事: '成功と達成のときかもしれません。これまでの努力が報われて、評価と自信が大きく花開くかも。堂々と成果を受け取ってみて。',
      一般: '喜びと成功のときなのかも。明るい気持ちで笑顔でいると、さらなる幸運を呼び込めそうです。心から今を楽しんでみて。' } },
    { num: 20, name: '審判', keyword: '再生・覚醒', readings: {
      人生: '転機と目覚めのときなのかもしれません。過去を振り返って決意を新たにすると、本来の自分が目を覚まし、新しい段階が始まりそうです。',
      恋愛: '再会や関係の復活の予感があるのかも。過去と向き合って許し受け入れると、縁が新たな段階へ進んでいきそうです。',
      仕事: '再評価やステップアップのときかもしれません。これまでの積み重ねが認められ、次の舞台への扉が開くかも。過去の経験が力になりそうです。',
      一般: '目覚めと再生のときなのかもしれません。心の奥の声に正直に従うと、進む道がはっきり定まってきそう。新しい自分が始まるのかも。' } },
    { num: 21, name: '世界', keyword: '完成・達成', readings: {
      人生: '一つの完成を迎えるときなのかもしれません。これまでの歩みが実を結んで、満ち足りた達成感に包まれそう。一区切りの先に、新たな世界が広がるかも。',
      恋愛: '関係が成熟して完成へ向かうときなのかも。深い満足と一体感の中で、絆が確かなものになっていきそうです。',
      仕事: '目標達成のときかもしれません。積み重ねてきたものが大きな成果になって、周囲に認められそう。次のステージの扉も開くかも。',
      一般: '完成と達成のときなのかもしれません。一つのサイクルが満ちて、充実を味わえそう。この達成が、次の新しい始まりへつながっていくかも。' } },
  ];

  const THEMES = {
    '人生': { label: '人生の行方', title: '人生の運勢', advice: ['焦らず一歩ずつ進んでみて。', '自分の選んだ道を信じてみて。', '流れに逆らわず進んでみて。', '小さな変化を大切に。'] },
    '恋愛': { label: '恋愛の行方', title: '恋愛の運勢', advice: ['素直な気持ちを大切に。', '相手の立場で考えてみて。', '自然体のあなたで向き合ってみて。', '焦らず縁を育ててみて。'] },
    '仕事': { label: '仕事の行方', title: '仕事の運勢', advice: ['一つずつ着実に進めてみて。', '周りとの協力を大切に。', '準備を怠らずに進んでみて。', '自信を持って取り組んでみて。'] },
    'その他': { label: '', title: '占いの結果', advice: ['心を静めて過ごしてみて。', '今日は自分を大切に。', '素直な気持ちが吉かも。', '無理はしないで。'] },
  };

  function shuffleDeck(seed) {
    const arr = MAJOR_ARCANA.map((c, i) => ({ ...c, index: i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor((seed + i * 929) % (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getCardImagePath(num) {
    return num + '.png';
  }

  const startSection = document.getElementById('start-section');
  const shuffleSection = document.getElementById('shuffle-section');
  const pickSection = document.getElementById('pick-section');
  const resultSection = document.getElementById('result-section');
  const btnShuffle = document.getElementById('btn-shuffle');
  const btnShuffleText = document.getElementById('btn-shuffle-text');
  const themeOptions = document.getElementById('theme-options');
  const themeOtherWrap = document.getElementById('theme-other-wrap');
  const themeOtherInput = document.getElementById('theme-other-input');
  const resultTitle = document.getElementById('result-title');
  const cardsRow = document.getElementById('cards-row');
  const cardName = document.getElementById('card-name');
  const cardKeyword = document.getElementById('card-keyword');
  const resultMessage = document.getElementById('result-message');
  const resultAdvice = document.getElementById('result-advice');
  const drawnCardEl = document.getElementById('drawn-card');
  const drawnCardImg = document.getElementById('drawn-card-img');
  const btnAgain = document.getElementById('btn-again');
  const shareX = document.getElementById('share-x');
  const shareLine = document.getElementById('share-line');
  const shareCopy = document.getElementById('share-copy');

  let lastShareText = '';
  let lastShareTextShort = '';
  let shuffledDeck = [];
  let selectedTheme = null;
  let otherText = '';
  const PICK_COUNT = 3;

  function show(section) {
    [startSection, shuffleSection, pickSection, resultSection].forEach(function (el) {
      el.classList.add('hidden');
    });
    section.classList.remove('hidden');
  }

  function themeLabel() {
    if (!selectedTheme) return '';
    if (selectedTheme === 'その他') return otherText.trim();
    return THEMES[selectedTheme].label;
  }

  function themeTitle() {
    if (selectedTheme === 'その他') {
      var t = otherText.trim();
      return t ? '「' + t + '」の運勢' : THEMES['その他'].title;
    }
    return selectedTheme ? THEMES[selectedTheme].title : '今日の運勢';
  }

  function readingKey() {
    return (selectedTheme && selectedTheme !== 'その他') ? selectedTheme : '一般';
  }

  function isReady() {
    if (!selectedTheme) return false;
    if (selectedTheme === 'その他') return otherText.trim().length > 0;
    return true;
  }

  function updateDrawButton() {
    var ready = isReady();
    btnShuffle.disabled = !ready;
    if (ready) {
      btnShuffleText.textContent = '「' + themeLabel() + '」で占う';
    } else if (selectedTheme === 'その他') {
      btnShuffleText.textContent = '占いたいことを入力してください';
    } else {
      btnShuffleText.textContent = '占うテーマを選んでください';
    }
  }

  function resetTheme() {
    selectedTheme = null;
    otherText = '';
    themeOtherInput.value = '';
    themeOtherWrap.classList.add('hidden');
    themeOptions.querySelectorAll('.theme-option').forEach(function (b) {
      b.classList.remove('selected');
      b.setAttribute('aria-checked', 'false');
    });
    updateDrawButton();
  }

  themeOptions.querySelectorAll('.theme-option').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedTheme = btn.dataset.theme;
      themeOptions.querySelectorAll('.theme-option').forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('selected', sel);
        b.setAttribute('aria-checked', sel ? 'true' : 'false');
      });
      if (selectedTheme === 'その他') {
        themeOtherWrap.classList.remove('hidden');
        themeOtherInput.focus();
      } else {
        themeOtherWrap.classList.add('hidden');
      }
      updateDrawButton();
    });
  });

  themeOtherInput.addEventListener('input', function () {
    otherText = themeOtherInput.value;
    updateDrawButton();
  });

  updateDrawButton();

  function buildCardEl(card, index) {
    const div = document.createElement('div');
    div.className = 'tarot-card';
    div.dataset.index = String(index);
    div.innerHTML = '<div class="card-face card-back"></div><div class="card-face card-front"><span class="card-number">' + (card.num + 1) + '</span><span class="card-name">' + card.name + '</span><span class="card-keyword">' + card.keyword + '</span></div>';
    return div;
  }

  btnShuffle.addEventListener('click', function () {
    if (!isReady()) return;
    show(shuffleSection);
    const seed = Date.now() + Math.random() * 1e6;
    shuffledDeck = shuffleDeck(seed);

    setTimeout(function () {
      show(pickSection);
      cardsRow.innerHTML = '';
      for (let i = 0; i < PICK_COUNT; i++) {
        const card = shuffledDeck[i];
        const el = buildCardEl(card, i);
        el.addEventListener('click', function () {
          const idx = parseInt(el.dataset.index, 10);
          const drawn = shuffledDeck[idx];
          const reading = drawn.readings[readingKey()] || drawn.readings['一般'];
          const adviceList = (THEMES[selectedTheme] || THEMES['その他']).advice;
          const advice = adviceList[idx % adviceList.length];
          const title = themeTitle();

          cardName.textContent = drawn.name;
          cardKeyword.textContent = drawn.keyword;
          drawnCardImg.src = getCardImagePath(drawn.num);
          drawnCardImg.alt = drawn.name;
          resultTitle.textContent = title;
          resultMessage.textContent = reading;
          resultAdvice.textContent = 'アドバイス：' + advice;

          lastShareTextShort = '【' + title + '】タロットは「' + drawn.name + '」！ ' + drawn.keyword + '。' + reading + ' 🃏';
          lastShareText = 'タロット占い｜' + title + '\n引いたカード：' + drawn.name + '（' + drawn.keyword + '）\n' + reading + '\nアドバイス：' + advice;

          drawnCardEl.classList.add('revealed');
          show(resultSection);
        });
        cardsRow.appendChild(el);
      }
    }, 1600);
  });

  shareX.addEventListener('click', function (e) {
    e.preventDefault();
    if (!lastShareTextShort) return;
    window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(lastShareTextShort), '_blank', 'noopener,noreferrer,width=550,height=420');
  });

  shareLine.addEventListener('click', function (e) {
    e.preventDefault();
    if (!lastShareTextShort) return;
    window.open('https://line.me/R/msg/text/?' + encodeURIComponent(lastShareTextShort), '_blank', 'noopener,noreferrer');
  });

  shareCopy.addEventListener('click', function () {
    if (!lastShareText) return;
    navigator.clipboard.writeText(lastShareText).then(function () {
      var orig = shareCopy.textContent;
      shareCopy.textContent = 'コピーしました！';
      setTimeout(function () { shareCopy.textContent = orig; }, 1500);
    }).catch(function () {
      alert('コピーに失敗しました。');
    });
  });

  btnAgain.addEventListener('click', function () {
    drawnCardEl.classList.remove('revealed');
    resetTheme();
    show(startSection);
  });
})();
