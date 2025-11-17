// 퀴즈 문구 배열 (40개 문구, 로마자 띄어쓰기 및 설명 문구 적용)
const quizzes = [
    {answer:"Hello (polite)", korean:"안녕하세요", roman:"an nyeong ha se yo", image:"", explanation: "The standard, polite way to greet someone. Literally means 'Are you at peace?'"},
    {answer:"Thank you (formal)", korean:"감사합니다", roman:"gam sa ham ni da", image:"", explanation: "The formal and most common way to say 'Thank you.'"},
    {answer:"Yes / I see.", korean:"네", roman:"ne", image:"", explanation: 
"A common, polite way to say 'Yes' or to acknowledge what someone said."},
    {answer:"No (polite)", korean:"아니요", roman:"a ni yo", image:"", explanation: "The polite way to say 'No.'"},
    {answer:"Sorry (formal)", korean:"죄송합니다", roman:"joe song ham ni da", image:"", explanation: "The polite/formal way to apologize for a mistake or inconvenience."},
    {answer:"Excuse me (to interrupt)", korean:"실례합니다", roman:"sil lye ham ni da", image:"", explanation: "Use this to interrupt, pass through, or get someone's attention."},
    {answer:"How much is 
this?", korean:"이거 얼마예요?", roman:"i geo eol ma ye yo", image:"", explanation: "A simple question used to ask the price of an item."},
    {answer:"Please help me.", korean:"도와 주세요", roman:"do wa ju se yo", image:"", explanation: "Used when asking for assistance."},
    {answer:"I'm okay / It's alright.", korean:"괜찮아요", roman:"gwaen chan a yo", image:"", explanation: "Used to say 'It's fine,' 'I'm okay,' or 'No, thank you.'"},
    {answer:"Pleased to meet you.", korean:"만나서 반갑습니다", roman:"man na seo ban gap seum ni da", image:"", explanation: "A 
standard, polite phrase used when meeting someone for the first time."},
    {answer:"Yes, please give me.", korean:"네, 주세요", roman:"ne, ju se yo", image:"", explanation: "Used to politely accept an offer or request an item."},
    {answer:"No, I'm okay.", korean:"아니요, 괜찮아요", roman:"a ni yo, gwaen chan a yo", image:"", explanation: "Used to politely decline an offer."},
    {answer:"Where is it?", korean:"어디예요?", roman:"eo di ye yo", image:"", explanation: "Used to ask the location of something or someone."},
    
    {answer:"Where is the restroom?", korean:"화장실이 어디예요?", roman:"hwa jang sil i eo di ye yo", image:"", explanation: "The standard, polite way to ask for the location of the bathroom."},
    {answer:"I am a student.", korean:"저는 학생입니다", roman:"jeo neun hak saeng ip ni da", image:"", explanation: "A formal way to state your occupation as a student."},
    {answer:"I will eat well.", korean:"잘 먹겠습니다", roman:"jal meok get seum ni da", image:"", explanation: "Said before starting a meal, often to the person who prepared it."},
    
    {answer:"I ate well.", korean:"잘 먹었습니다", roman:"jal meok eot seum ni da", image:"", explanation: "Said after finishing a meal, expressing gratitude."},
    {answer:"Just a moment.", korean:"잠시만요", roman:"jam si man yo", image:"", explanation: "Used to politely ask someone to wait briefly."},
    {answer:"Please say that again.", korean:"다시 말씀해 주세요", roman:"da si mal sseum hae ju se yo", image:"", explanation: "A polite way to ask for repetition."},
    {answer:"Goodbye (to person staying)", korean:"안녕히 계세요", roman:"an nyeong hi gye se yo", image:"", explanation: "Used by the 
person leaving to the person staying."},
    {answer:"What is your name?", korean:"이름이 뭐예요?", roman:"i reum i mwo ye yo", image:"", explanation: "A common, polite way to ask for someone's name."},
    {answer:"I can't speak Korean.", korean:"한국어를 못 해요", roman:"han gu geo reul mot hae yo", image:"", explanation: "Used to indicate that you cannot speak the Korean language."},
    {answer:"Can you speak English?", korean:"영어 할 수 있어요?", roman:"yeong eo hal su it seo yo", image:"", explanation: "Used to ask if someone is capable 
of speaking English."},
    {answer:"I understand.", korean:"이해했어요", roman:"i hae haet seo yo", image:"", explanation: "Used to confirm that you comprehended something."},
    {answer:"I don't understand.", korean:"이해 못 했어요", roman:"i hae mot haet seo yo", image:"", explanation: "Used to state that you did not comprehend something."},
    {answer:"I like it / Good.", korean:"좋아요", roman:"jo a yo", image:"", explanation: "Used to express approval, agreement, or satisfaction."},
    {answer:"I don't like it.", korean:"싫어요", roman:"silh eo yo", image:"", explanation: "Used 
to express disapproval or rejection."},
    {answer:"What time is it now?", korean:"지금 몇 시예요?", roman:"ji geum myeot si ye yo", image:"", explanation: "Used to ask the current time."},
    {answer:"Please give me the menu.", korean:"메뉴 주세요", roman:"me nyu ju se yo", image:"", explanation: "Used in a restaurant to request the menu."},
    {answer:"Please give me one of this.", korean:"이거 하나 주세요", roman:"i geo ha na ju se yo", image:"", explanation: "Used to order one specific item."},
    
    {answer:"Please give me the check.", korean:"계산해 주세요", roman:"gye san hae ju se yo", image:"", explanation: "Used in a restaurant to ask for the bill/check."},
    {answer:"How do I get to [place]?", korean:"[장소]에 어떻게 가요?", roman:"[jang so] e eo tteoh ge ga yo", image:"", explanation: "Used to ask for directions to a specific location (replace [place] with the name of the location)."},
    {answer:"Please speak slowly.", korean:"천천히 말해 주세요", roman:"cheon cheon hi mal hae ju se yo", image:"", explanation: "Used when asking someone to reduce their speaking speed."},

    {answer:"Please say it one more time.", korean:"다시 한번 말해 주세요", roman:"da si han beon mal hae ju se yo", image:"", explanation: "Used to ask for the phrase to be repeated."},
    {answer:"Congratulations!", korean:"축하합니다!", roman:"chuk ha ham ni da", image:"", explanation: "Used to express congratulations (formal)."},
    {answer:"I'm hungry.", korean:"배고파요", roman:"bae go pa yo", image:"", explanation: "Used to express the state of being hungry."},
    {answer:"I'm thirsty.", korean:"목 말라요", roman:"mok mal la yo", image:"", explanation: "Used 
to express the state of being thirsty."},
    {answer:"I'm tired.", korean:"피곤해요", roman:"pi gon hae yo", image:"", explanation: "Used to express the state of being tired."},
    {answer:"I miss you.", korean:"보고 싶어요", roman:"bo go sip peo yo", image:"", explanation: "Used to express missing someone or wanting to see them."},
    {answer:"It's fun/interesting.", korean:"재미있어요", roman:"jae mi it seo yo", image:"", explanation: "Used to describe something as fun or engaging."},
    {answer:"It's delicious.", korean:"맛있어요", roman:"mat it seo yo", image:"", 
explanation: "Used to describe food as tasting good."},
    {answer:"Be careful.", korean:"조심하세요", roman:"jo sim ha se yo", image:"", explanation: "Used to warn someone to be careful or cautious."},
    {answer:"See you next time.", korean:"다음에 만나요", roman:"da eum e man na yo", image:"", explanation: "A common farewell meaning 'Let's meet next time.'"},
    {answer:"Sleep well.
/ Good night.", korean:"잘 자요", roman:"jal ja yo", image:"", explanation: "An informal but gentle way to say good night."},
    {answer:"What are you doing today?", korean:"오늘은 뭐 해요?", roman:"o neul eun mwo hae yo", image:"", explanation: "Used to ask what someone's plans are for the day."}
];

// 배열 섞기 헬퍼 함수
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i 
+ 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// 퀴즈 순서를 섞습니다.
const shuffledQuizzes = shuffle([...quizzes]);
let currentQuiz = 0;

function loadQuiz() {
  const quiz = shuffledQuizzes[currentQuiz];
  const questionEl = document.getElementById("quiz-word");
  const imgEl = document.getElementById("quiz-img");
  const optionsEl = document.getElementById("options");
  const 
resultEl = document.getElementById("result");
  const nextBtn = document.getElementById("nextBtn");
  const promptEl = document.getElementById("prompt");

  // 프롬프트 및 질문 설정
  promptEl.innerText = "Translate this phrase into Korean";
  questionEl.innerText = quiz.answer;

  // 이미지 숨김
  imgEl.style.display = "none";

  // 이전 내용 초기화
  optionsEl.innerHTML = "";
  resultEl.innerHTML = "";
  nextBtn.style.display = "none";

  // 3개의 옵션 세트 구성: 정답 + 무작위 오답 2개
  const otherOptions = shuffle(quizzes.filter(q => q.answer !== quiz.answer)).slice(0,2);
  const optionSet = shuffle([quiz, ...otherOptions]);

  optionSet.forEach(opt => {
    const row = document.createElement("div");
    row.className = "option-row";

    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerText = `${opt.korean} (${opt.roman})`; 
    btn.onclick = () => checkAnswer(opt.answer, opt.korean, opt.roman, opt.explanation);

    const sb = document.createElement("button");
    sb.className = "sound-btn";

    sb.innerText = "🔊";
    sb.onclick = () => playSound(opt.korean);

    row.appendChild(btn);
    row.appendChild(sb);
    optionsEl.appendChild(row);
  });
}

// checkAnswer 함수 (설명 문구 표시 로직 포함)
function checkAnswer(selected, korean, roman, explanation) {
  const quiz = shuffledQuizzes[currentQuiz];
  const resultEl = document.getElementById("result");

  if (selected === quiz.answer) {
    resultEl.style.color = "green";
    // 1. 정답 메시지 표시
    let resultText = `✅ Correct! ${korean} (${roman})`;
    // 2. 설명 문구 추가
    if (explanation) {
        resultText += `<span class="explanation">${explanation}</span>`;
    }

    resultEl.innerHTML = resultText;
    document.getElementById("nextBtn").style.display = "block";
  } else {
    resultEl.style.color = "red";
    resultEl.innerText = "❌ Wrong! Try again.";
  }
}

function nextQuiz() {
  currentQuiz++;
  if (currentQuiz >= shuffledQuizzes.length) {
    // 완료 메시지 변경
    document.getElementById("quiz-word").innerText = "🎉 You completed all questions!";
    document.getElementById("quiz-img").style.display = "none";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerText = "";
    document.getElementById("nextBtn").style.display = "none";
    return;
  }
  loadQuiz();
}

// 한국어 TTS 재생 함수 (속도 0.8로 느리게 조정)
function playSound(text) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ko-KR";
  // **음성 속도를 0.8로 느리게 설정**
  utterance.rate = 0.8;
  window.speechSynthesis.cancel(); 
  window.speechSynthesis.speak(utterance);
}

// 퀴즈 시작
loadQuiz();