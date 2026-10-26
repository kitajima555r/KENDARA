(function () {
  const MAJOR_ARCANA = [
    { num: 0, name: '愚者', keyword: '新しい始まり・冒険', fortunes: ['今日はいつもと違う道を選んでみて。小さな冒険が運を開く。', '新しい一歩を踏み出すのに最適な日。直感を信じて。', '肩の力を抜いて、流れに乗れば良いことがある。'] },
    { num: 1, name: '魔術師', keyword: '創造・意志の力', fortunes: ['あなたの意志が形になりやすい日。やりたいことを口にしてみて。', 'アイデアを形にするチャンス。今日動き出せば道が開ける。', '才能を発揮できる一日。自信を持って前に。'] },
    { num: 2, name: '女教皇', keyword: '直感・神秘', fortunes: ['直感が冴えている日。静かに自分と向き合う時間を。', '答えはすでに心にある。今日は内なる声を聞いて。', '秘密やヒントが明かされそう。本や夢に注目。'] },
    { num: 3, name: '女帝', keyword: '豊かさ・母性', fortunes: ['恵みと豊かさが巡ってくる日。自然や美しいものに触れて。', '人を癒す力が高まっている。自分にも優しく。', '創造性や愛情が実を結びやすい。表現することを恐れずに。'] },
    { num: 4, name: '皇帝', keyword: '権威・安定', fortunes: ['リーダーシップを発揮するのに良い日。決断を。', '土台を固める一日。ルールや計画を見直して。', '安定と信頼が得られやすい。約束を守ることで運が上がる。'] },
    { num: 5, name: '教皇', keyword: '伝統・教え', fortunes: ['先人の知恵やアドバイスが役立つ日。相談してみて。', '学びや縁が広がる。本や講座、人との対話を。', '正しい道を示すサインが現れやすい。素直に受け止めて。'] },
    { num: 6, name: '恋人', keyword: '愛・選択', fortunes: ['人との縁や絆が深まる日。大切な人に想いを伝えて。', '選択の時。心が動く方を選べば間違いない。', '調和とパートナーシップに恵まれる。協力が吉。'] },
    { num: 7, name: '戦車', keyword: '勝利・決意', fortunes: ['前に進む力が漲っている。迷わず進んで。', '目標に向かって突き進むのに最適。諦めなければ道は開ける。', '小さな勝利を積み重ねる日。一つずつクリアして。'] },
    { num: 8, name: '力', keyword: '勇気・忍耐', fortunes: ['柔らかい強さで困難を乗り越えられる。焦らないで。', '忍耐と優しさが今日の鍵。自分と相手を責めずに。', '内なる強さに気づく日。あなたにはできる。'] },
    { num: 9, name: '隠者', keyword: '内省・知恵', fortunes: ['一人の時間が大切な日。静かに考えると答えが見える。', '無理に動かず、内側を整えるのに向いている。', '先を見据えた判断ができる。慌てずに。'] },
    { num: 10, name: '運命の輪', keyword: '変化・循環', fortunes: ['流れが変わり始める日。変化を恐れず受け入れて。', '巡り合わせが動く。新しい出会いやチャンスに目を向けて。', '良い循環が始まるサイン。感謝の気持ちを忘れずに。'] },
    { num: 11, name: '正義', keyword: '公平・真実', fortunes: ['バランスを取る一日。感情より道理で判断して。', '真実が明らかになりやすい。嘘をつかず誠実に。', '約束やルールを守ることで運気が安定する。'] },
    { num: 12, name: '吊るされた男', keyword: '見直し・犠牲', fortunes: ['いったん立ち止まり、視点を変えると見えるものがある。', '我慢や待つ時期。無理に動かず、流れに任せて。', '手放すことで次のステップが開ける。執着を緩めて。'] },
    { num: 13, name: '死神', keyword: '終わりと始まり', fortunes: ['何かを終わらせることで、新しいものが始まる。', '古い習慣や考えを手放すのに良い日。', '終わりは始まり。前を向いて歩いて。'] },
    { num: 14, name: '節制', keyword: 'バランス・調和', fortunes: ['ほどほどが吉。やりすぎに注意して。', '心身のバランスを整える一日。休息も仕事も程よく。', '調和を意識すると人間関係もうまくいく。'] },
    { num: 15, name: '悪魔', keyword: '誘惑・執着', fortunes: ['誘惑に気をつけて。本当に必要なものか見極めて。', '執着を手放すと楽になる。肩の荷を下ろして。', '習慣や依存を見直すサイン。自分を責めずに。'] },
    { num: 16, name: '塔', keyword: '崩壊・覚醒', fortunes: ['予想外のことが起きても、それは新しい土台のため。', 'がらりと変わる日。変化を拒まず受け止めて。', '古い考えが崩れることで、本当の答えに近づく。'] },
    { num: 17, name: '星', keyword: '希望・癒し', fortunes: ['希望の光が差す日。小さな願いも叶いやすく。', '心身を癒すのに最適。自然や好きなことでリフレッシュ。', '前向きな気持ちが運を呼び込む。笑顔を忘れずに。'] },
    { num: 18, name: '月', keyword: '曖昧・潜在意識', fortunes: ['見えない部分に答えがある日。夢や直感を大切に。', '霧が晴れるまで焦らず。やがて道は見える。', '不安は一時的。信じる道を歩いて。'] },
    { num: 19, name: '太陽', keyword: '成功・喜び', fortunes: ['明るく開かれた一日。やる気と幸運に恵まれる。', '成功や喜びが舞い込む日。素直に喜んで。', '人気運も上昇。笑顔で過ごすとさらに良い。'] },
    { num: 20, name: '審判', keyword: '再生・覚醒', fortunes: ['過去の自分を振り返り、やり直すチャンスの日。', '本当に大切なものがはっきりする。それに従って。', '新しい自分が目覚める。前向きな決意を。'] },
    { num: 21, name: '世界', keyword: '完成・達成', fortunes: ['一つのサイクルが完成する日。達成感を味わって。', '全体がうまく回り始める。感謝を伝えるとさらに吉。', '次のステージへの扉が開く。自信を持って。'] },
  ];

  const THEMES = {
    '人生': { label: '人生の行方', title: '人生の運勢', advice: ['焦らず一歩ずつ進んで。', '自分の選んだ道を信じて。', '流れに逆らわず進んでみて。', '小さな変化を大切に。'] },
    '恋愛': { label: '恋愛の行方', title: '恋愛の運勢', advice: ['素直な気持ちを大切に。', '相手の立場で考えてみて。', '自然体のあなたで向き合って。', '焦らず縁を育てて。'] },
    '仕事': { label: '仕事の行方', title: '仕事の運勢', advice: ['一つずつ着実に進めて。', '周りとの協力を大切に。', '準備を怠らずに進んで。', '自信を持って取り組んで。'] },
    'その他': { label: '', title: '占いの結果', advice: ['心を静めて過ごして。', '今日は自分を大切に。', '素直な気持ちが吉。', '無理はしないで。'] },
  };

  function shuffleDeck(seed) {
    const arr = MAJOR_ARCANA.map((c, i) => ({ ...c, index: i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor((seed + i * 929) % (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickFromSeed(seed, arr) {
    const r = Math.sin(seed * 9999) * 10000;
    const t = r - Math.floor(r);
    return arr[Math.floor(Math.abs(t) * arr.length)];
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
          const fortune = pickFromSeed(seed + idx * 100, drawn.fortunes);
          const adviceList = (THEMES[selectedTheme] || THEMES['その他']).advice;
          const advice = adviceList[idx % adviceList.length];
          const title = themeTitle();

          cardName.textContent = drawn.name;
          cardKeyword.textContent = drawn.keyword;
          drawnCardImg.src = getCardImagePath(drawn.num);
          drawnCardImg.alt = drawn.name;
          resultTitle.textContent = title;
          resultMessage.textContent = fortune;
          resultAdvice.textContent = 'アドバイス：' + advice;

          lastShareTextShort = '【' + title + '】タロットは「' + drawn.name + '」！ ' + drawn.keyword + '。' + fortune + ' 🃏';
          lastShareText = 'タロット占い｜' + title + '\n引いたカード：' + drawn.name + '（' + drawn.keyword + '）\n' + fortune + '\nアドバイス：' + advice;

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
