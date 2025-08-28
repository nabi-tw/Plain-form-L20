// 動詞データベース
const verbData = {
    1: [ // Iグループ
        {
            masu: "働きます",
            present_pos: "働く",
            present_neg: "働かない",
            past_pos: "働いた",
            past_neg: "働かなかった"
        },
        {
            masu: "行きます",
            present_pos: "行く",
            present_neg: "行かない",
            past_pos: "行った",
            past_neg: "行かなかった"
        },
        {
            masu: "泳ぎます",
            present_pos: "泳ぐ",
            present_neg: "泳がない",
            past_pos: "泳いだ",
            past_neg: "泳がなかった"
        },
        {
            masu: "飲みます",
            present_pos: "飲む",
            present_neg: "飲まない",
            past_pos: "飲んだ",
            past_neg: "飲まなかった"
        },
        {
            masu: "遊びます",
            present_pos: "遊ぶ",
            present_neg: "遊ばない",
            past_pos: "遊んだ",
            past_neg: "遊ばなかった"
        },
        {
            masu: "帰ります",
            present_pos: "帰る",
            present_neg: "帰らない",
            past_pos: "帰った",
            past_neg: "帰らなかった"
        },
        {
            masu: "あります",
            present_pos: "ある",
            present_neg: "ない",
            past_pos: "あった",
            past_neg: "なかった"
        },
        {
            masu: "会います",
            present_pos: "会う",
            present_neg: "会わない",
            past_pos: "会った",
            past_neg: "会わなかった"
        },
        {
            masu: "待ちます",
            present_pos: "待つ",
            present_neg: "待たない",
            past_pos: "待った",
            past_neg: "待たなかった"
        },
        {
            masu: "話します",
            present_pos: "話す",
            present_neg: "話さない",
            past_pos: "話した",
            past_neg: "話さなかった"
        },
        {
            masu: "いります",
            present_pos: "いる",
            present_neg: "いらない",
            past_pos: "いった",
            past_neg: "いらなかった"
        },
        {
            masu: "登ります",
            present_pos: "登る",
            present_neg: "登らない",
            past_pos: "登った",
            past_neg: "登らなかった"
        },
        {
            masu: "泊まります",
            present_pos: "泊まる",
            present_neg: "泊まらない",
            past_pos: "泊まった",
            past_neg: "泊まらなかった"
        },
        {
            masu: "なります",
            present_pos: "なる",
            present_neg: "ならない",
            past_pos: "なった",
            past_neg: "ならなかった"
        },
        {
            masu: "なくします",
            present_pos: "なくす",
            present_neg: "なくさない",
            past_pos: "なくした",
            past_neg: "なくさなかった"
        },
        {
            masu: "払います",
            present_pos: "払う",
            present_neg: "払わない",
            past_pos: "払った",
            past_neg: "払わなかった"
        },
        {
            masu: "返します",
            present_pos: "返す",
            present_neg: "返さない",
            past_pos: "返した",
            past_neg: "返さなかった"
        },
        {
            masu: "脱ぎます",
            present_pos: "脱ぐ",
            present_neg: "脱がない",
            past_pos: "脱いだ",
            past_neg: "脱がなかった"
        },
        {
            masu: "持っていきます",
            present_pos: "持っていく",
            present_neg: "持っていかない",
            past_pos: "持っていった",
            past_neg: "持っていかなかった"
        },
        {
            masu: "入ります",
            present_pos: "入る",
            present_neg: "入らない",
            past_pos: "入った",
            past_neg: "入らなかった"
        }
    ],
    2: [ // IIグループ
        {
            masu: "調べます",
            present_pos: "調べる",
            present_neg: "調べない",
            past_pos: "調べた",
            past_neg: "調べなかった"
        },
        {
            masu: "覚えます",
            present_pos: "覚える",
            present_neg: "覚えない",
            past_pos: "覚えた",
            past_neg: "覚えなかった"
        },
        {
            masu: "忘れます",
            present_pos: "忘れる",
            present_neg: "忘れない",
            past_pos: "忘れた",
            past_neg: "忘れなかった"
        },
        {
            masu: "出かけます",
            present_pos: "出かける",
            present_neg: "出かけない",
            past_pos: "出かけた",
            past_neg: "出かけなかった"
        }
    ],
    3: [ // IIIグループ
        {
            masu: "掃除します",
            present_pos: "掃除する",
            present_neg: "掃除しない",
            past_pos: "掃除した",
            past_neg: "掃除しなかった"
        },
        {
            masu: "持ってきます",
            present_pos: "持ってくる",
            present_neg: "持ってこない",
            past_pos: "持ってきた",
            past_neg: "持ってこなかった"
        },
        {
            masu: "心配します",
            present_pos: "心配する",
            present_neg: "心配しない",
            past_pos: "心配した",
            past_neg: "心配しなかった"
        },
        {
            masu: "出張します",
            present_pos: "出張する",
            present_neg: "出張しない",
            past_pos: "出張した",
            past_neg: "出張しなかった"
        }
    ]
};

// アプリケーション状態
let currentState = {
    selectedGroup: null,
    currentQuestions: [],
    currentQuestionIndex: 0,
    isReviewMode: false,
    difficultQuestions: JSON.parse(localStorage.getItem('difficultQuestions') || '[]'),
    completedQuestions: 0
};

// 画面管理
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// グループ選択
function selectGroup(group) {
    currentState.selectedGroup = group;
    
    // 前回選択されたグループをリセット
    document.querySelectorAll('.group-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // 選択されたボタンにクラスを追加
    event.target.closest('.group-btn').classList.add('selected');
    
    updateReviewButton();
}

// 復習ボタンの更新
function updateReviewButton() {
    const reviewBtn = document.getElementById('review-btn');
    const reviewCount = document.getElementById('review-count');
    const difficultCount = currentState.difficultQuestions.length;
    
    if (difficultCount > 0) {
        reviewBtn.disabled = false;
        reviewCount.textContent = `(${difficultCount}問)`;
    } else {
        reviewBtn.disabled = true;
        reviewCount.textContent = '(0問)';
    }
}

// 練習開始
function startPractice() {
    if (!currentState.selectedGroup) {
        alert('練習するグループを選択してください。');
        return;
    }
    
    currentState.isReviewMode = false;
    initializeQuestions();
    showScreen('practice-screen');
    displayCurrentQuestion();
}

// 復習開始
function startReview() {
    if (currentState.difficultQuestions.length === 0) {
        alert('復習する問題がありません。');
        return;
    }
    
    currentState.isReviewMode = true;
    currentState.currentQuestions = [...currentState.difficultQuestions];
    currentState.currentQuestionIndex = 0;
    showScreen('practice-screen');
    displayCurrentQuestion();
}

// 問題の初期化
function initializeQuestions() {
    let questions = [];
    
    if (currentState.selectedGroup === 'random') {
        // 全グループからランダムに選択
        const allVerbs = [...verbData[1], ...verbData[2], ...verbData[3]];
        questions = shuffleArray([...allVerbs]);
    } else {
        // 選択されたグループの動詞
        questions = shuffleArray([...verbData[currentState.selectedGroup]]);
    }
    
    currentState.currentQuestions = questions;
    currentState.currentQuestionIndex = 0;
}

// 配列をシャッフル
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 現在の問題を表示
function displayCurrentQuestion() {
    const currentQuestion = currentState.currentQuestions[currentState.currentQuestionIndex];
    const totalQuestions = currentState.currentQuestions.length;
    const currentQuestionNum = currentState.currentQuestionIndex + 1;
    
    // グループ表示
    const groupName = getGroupName(currentQuestion);
    document.getElementById('current-group').textContent = groupName;
    
    // 動詞表示
    document.getElementById('current-verb').textContent = currentQuestion.masu;
    
    // 進捗表示
    document.getElementById('progress-text').textContent = `${currentQuestionNum} / ${totalQuestions}`;
    const progressPercent = (currentQuestionNum / totalQuestions) * 100;
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;
    
    // マスクをリセット
    resetMasks(currentQuestion);
}

// グループ名を取得
function getGroupName(verb) {
    for (let group in verbData) {
        if (verbData[group].includes(verb)) {
            return group === '1' ? 'Iグループ' : group === '2' ? 'IIグループ' : 'IIIグループ';
        }
    }
    return '';
}

// マスクをリセット
function resetMasks(currentQuestion) {
    const masks = document.querySelectorAll('.mask');
    const answers = [
        currentQuestion.present_pos,
        currentQuestion.present_neg,
        currentQuestion.past_pos,
        currentQuestion.past_neg
    ];
    
    masks.forEach((mask, index) => {
        mask.textContent = '[ クリックで表示 ]';
        mask.className = 'mask';
        mask.setAttribute('data-answer', answers[index]);
    });
}

// 答えを表示
function revealAnswer(element) {
    if (element.classList.contains('revealed')) return;
    
    const answer = element.getAttribute('data-answer');
    element.textContent = answer;
    element.classList.add('revealed');
}

// 難しいとマーク
function markDifficult() {
    const currentQuestion = currentState.currentQuestions[currentState.currentQuestionIndex];
    
    // 既に難しい問題リストにあるかチェック
    const exists = currentState.difficultQuestions.some(q => 
        q.masu === currentQuestion.masu
    );
    
    if (!exists) {
        currentState.difficultQuestions.push({...currentQuestion});
        localStorage.setItem('difficultQuestions', JSON.stringify(currentState.difficultQuestions));
        
        // ボタンのフィードバック
        const btn = event.target.closest('.difficulty-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="icon">✅</span> 追加済み';
        btn.style.backgroundColor = '#22c55e';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 1500);
    }
}

// 次の問題
function nextQuestion() {
    currentState.currentQuestionIndex++;
    
    if (currentState.currentQuestionIndex >= currentState.currentQuestions.length) {
        // 練習完了
        showResult();
    } else {
        displayCurrentQuestion();
    }
}

// 結果表示
function showResult() {
    const totalQuestions = currentState.currentQuestions.length;
    
    // 復習練習が終わった場合、復習記録を消去
    if (currentState.isReviewMode) {
        currentState.difficultQuestions = [];
        localStorage.removeItem('difficultQuestions');
    }
    
    const difficultCount = currentState.difficultQuestions.length;
    
    document.getElementById('total-questions').textContent = totalQuestions;
    document.getElementById('difficult-count').textContent = difficultCount;
    
    showScreen('result-screen');
}

// メニューに戻る
function backToMenu() {
    showScreen('menu-screen');
    updateReviewButton();
}

// もう一度練習
function startAgain() {
    if (currentState.isReviewMode) {
        startReview();
    } else {
        startPractice();
    }
}

// 復習問題をクリア（開発用）
function clearDifficultQuestions() {
    currentState.difficultQuestions = [];
    localStorage.removeItem('difficultQuestions');
    updateReviewButton();
}

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    updateReviewButton();
    showScreen('menu-screen');
});