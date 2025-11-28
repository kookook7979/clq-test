"use client";

import { useState, useEffect } from "react";

type Question = {
  id: string;
  wordKor: string;
  wordHanja: string;
  stem: string;
  options: string[];
  correctIndex: number;
  difficulty: "EASY" | "MID" | "HARD";
};

const TIME_LIMIT = 600; // 10분 (초)

const questions: Question[] = [
  // EASY 구간 A01~A10
  {
    id: "A01",
    wordKor: "진로",
    wordHanja: "進路",
    stem: "'진로'의 뜻으로 알맞은 것은?",
    options: ["앞으로 나아갈 길", "진한 노란색", "진흙길", "나쁜 길", "모름"],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A02",
    wordKor: "성찰",
    wordHanja: "省察",
    stem: "다음 중 '성찰'에 해당하는 행동은?",
    options: [
      "반성문을 쓰며 자신의 행동을 돌아본다",
      "운동장에서 뛴다",
      "게임을 한다",
      "친구와 수다를 떤다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A03",
    wordKor: "최선",
    wordHanja: "最善",
    stem: "문장을 자연스럽게 완성하는 말은? '나는 오늘 (    )을 다했다.'",
    options: ["최선을", "최소를", "최신을", "최상을", "모름"],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A04",
    wordKor: "비판",
    wordHanja: "批判",
    stem: "'비판'의 의미로 알맞은 것은?",
    options: [
      "잘못을 지적하고 평가함",
      "무조건 칭찬함",
      "무시하고 지나감",
      "아무 말도 하지 않음",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A05",
    wordKor: "개념",
    wordHanja: "槪念",
    stem: "'개념'이 올바르게 쓰인 문장은?",
    options: [
      "이 단원의 핵심 개념을 정리했다",
      "개념을 먹어 버렸다",
      "개념이 뛰어다녔다",
      "개념이 잠들었다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A06",
    wordKor: "진실",
    wordHanja: "眞實",
    stem: "'진실'의 뜻으로 알맞은 것은?",
    options: ["사실인 일", "거짓말", "의심스러운 일", "꾸며 낸 이야기", "모름"],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A07",
    wordKor: "선택",
    wordHanja: "選擇",
    stem: "어떤 상황이 '선택'에 가장 가깝다고 볼 수 있는가?",
    options: [
      "두 개 중 하나를 고른다",
      "조용히 앉아 있다",
      "그냥 걷는다",
      "잠을 잔다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A08",
    wordKor: "판단",
    wordHanja: "判斷",
    stem: "'판단'이라 부를 수 있는 행동은?",
    options: [
      "여러 정보를 보고 옳고 그름을 가린다",
      "아무 생각 없이 고른다",
      "멍하니 바라본다",
      "그냥 따라 한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A09",
    wordKor: "논의",
    wordHanja: "論議",
    stem: "'논의'의 뜻으로 알맞은 것은?",
    options: [
      "어떤 주제에 대해 의견을 나눔",
      "혼자 조용히 생각함",
      "남의 말을 듣기만 함",
      "상대방을 칭찬만 함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "A10",
    wordKor: "과정",
    wordHanja: "過程",
    stem: "다음 중 '과정'이 자연스럽게 쓰인 문장은?",
    options: [
      "학습 과정이 중요하다",
      "과정이 뛰어다녔다",
      "과정을 먹어 버렸다",
      "과정이 잠들었다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },

  // MID 구간 A11~A25
  {
    id: "A11",
    wordKor: "목표",
    wordHanja: "目標",
    stem: "'목표'의 뜻으로 가장 알맞은 것은?",
    options: [
      "이루고자 하는 대상이나 수준",
      "지나가는 길",
      "지켜야 하는 규칙",
      "우연히 만난 일",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A12",
    wordKor: "근거",
    wordHanja: "根據",
    stem: "'근거 없는 주장'이라는 말의 의미는?",
    options: [
      "이유나 자료가 없음",
      "시간이 없음",
      "장소가 없음",
      "사람이 없음",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A13",
    wordKor: "영향",
    wordHanja: "影響",
    stem: "다음 중 '영향'과 관련된 상황은?",
    options: [
      "비가 와서 소풍 날짜를 바꾼다",
      "창밖을 바라본다",
      "책상을 정리한다",
      "우산을 장난삼아 흔든다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A14",
    wordKor: "정보",
    wordHanja: "情報",
    stem: "'정보'의 뜻으로 가장 알맞은 것은?",
    options: [
      "어떤 사실에 대해 알려진 내용",
      "광고 문구",
      "근거 없는 소문",
      "사람들이 떠드는 이야기",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A15",
    wordKor: "실천",
    wordHanja: "實踐",
    stem: "다음 중 '실천'이라고 볼 수 있는 행동은?",
    options: [
      "세운 계획을 실제 행동으로 옮긴다",
      "생각만 계속한다",
      "입으로만 약속한다",
      "하기 싫다고 포기한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A16",
    wordKor: "관점",
    wordHanja: "觀點",
    stem: "'관점'이란 무엇을 의미하는가?",
    options: [
      "어떤 대상을 바라보는 입장이나 생각",
      "물건이 놓인 자리",
      "사람이 서 있는 위치",
      "시간이 흐르는 속도",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A17",
    wordKor: "요인",
    wordHanja: "要因",
    stem: "'요인'의 뜻으로 알맞은 것은?",
    options: [
      "어떤 결과를 일으키는 원인",
      "사물의 겉모양",
      "사람이 있는 장소",
      "어떤 일이 일어난 시간",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A18",
    wordKor: "구성",
    wordHanja: "構成",
    stem: "다음 중 '구성'이 자연스럽게 쓰인 문장은?",
    options: [
      "이 소설의 구성은 세 부분으로 나뉜다",
      "구성이 뛰고 있다",
      "구성을 먹었다",
      "구성이 울고 있다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A19",
    wordKor: "절차",
    wordHanja: "節次",
    stem: "'절차'의 뜻은 무엇인가?",
    options: [
      "어떤 일을 진행하는 차례와 과정",
      "해야 할 숙제의 양",
      "사람이 모이는 순서",
      "발표하는 사람의 수",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A20",
    wordKor: "상호",
    wordHanja: "相互",
    stem: "'상호'라는 말의 의미로 알맞은 것은?",
    options: ["서로 서로", "한쪽만", "아무도", "가끔씩", "모름"],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A21",
    wordKor: "탐구",
    wordHanja: "探究",
    stem: "다음 중 '탐구'에 가장 알맞은 상황은?",
    options: [
      "왜 그런지 이유를 찾기 위해 자료를 살펴본다",
      "친구와 잡담을 나눈다",
      "멍하니 시간을 보낸다",
      "음악만 듣는다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A22",
    wordKor: "유지",
    wordHanja: "維持",
    stem: "'유지'의 뜻으로 가장 알맞은 것은?",
    options: [
      "상태를 계속 보존함",
      "새로 바꿈",
      "모두 버림",
      "완전히 바꿈",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A23",
    wordKor: "확보",
    wordHanja: "確保",
    stem: "'확보'의 의미는 무엇인가?",
    options: [
      "필요한 것을 손에 넣어 가지고 있음",
      "다 버림",
      "일부만 남김",
      "제자리로 돌려놓음",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A24",
    wordKor: "보완",
    wordHanja: "補完",
    stem: "'보완'의 뜻은 무엇인가?",
    options: [
      "부족한 부분을 채워서 완전하게 함",
      "잘못된 것을 없앰",
      "새로운 것을 덧붙임",
      "기존 것을 줄임",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "A25",
    wordKor: "제시",
    wordHanja: "提示",
    stem: "'제시'의 의미로 가장 알맞은 것은?",
    options: [
      "어떤 내용을 꺼내어 보이거나 알림",
      "감추어 둠",
      "버려 둠",
      "혼자 생각함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },

  // HARD 구간 A26~A40
  {
    id: "A26",
    wordKor: "통찰",
    wordHanja: "洞察",
    stem: "'통찰'의 뜻은 무엇인가?",
    options: [
      "사물이나 현상의 본질을 꿰뚫어 봄",
      "겉모습만 본다",
      "소리만 듣는다",
      "다른 사람 말을 반복한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A27",
    wordKor: "개혁",
    wordHanja: "改革",
    stem: "'개혁'의 의미를 고르시오.",
    options: [
      "낡은 제도나 관행을 고쳐 새롭게 함",
      "아무 변화 없이 유지함",
      "뒤로 되돌아감",
      "일부만 약하게 함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A28",
    wordKor: "공헌",
    wordHanja: "貢獻",
    stem: "다음 중 '공헌'이라고 볼 수 있는 행동은?",
    options: [
      "지역사회에 도움이 되는 활동을 한다",
      "혼자 게임을 한다",
      "길을 막고 소란을 피운다",
      "아무 일도 하지 않는다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A29",
    wordKor: "확산",
    wordHanja: "擴散",
    stem: "'확산'에 해당하는 상황은?",
    options: [
      "새로운 소식이 사람들 사이에 빠르게 퍼져 나간다",
      "한 장소에만 머문다",
      "점점 줄어든다",
      "아무에게도 알려지지 않는다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A30",
    wordKor: "자각",
    wordHanja: "自覺",
    stem: "'자각'의 뜻으로 알맞은 것은?",
    options: [
      "스스로 깨달아 알게 됨",
      "남이 알려 주어 알게 됨",
      "전혀 알지 못함",
      "일단 외우기만 함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A31",
    wordKor: "창의",
    wordHanja: "創意",
    stem: "'창의'의 의미는?",
    options: [
      "새롭고 독창적인 생각을 함",
      "남의 생각을 그대로 따라 함",
      "시킨 대로만 함",
      "아무 생각도 하지 않음",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A32",
    wordKor: "논증",
    wordHanja: "論證",
    stem: "'논증'이란 무엇인가?",
    options: [
      "근거를 들어 자신의 주장이 옳음을 밝힘",
      "느낌만 말함",
      "상대방 말을 따라 함",
      "사실을 나열만 함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A33",
    wordKor: "비유",
    wordHanja: "比喩",
    stem: "'비유'의 뜻은?",
    options: [
      "어떤 대상을 다른 것에 빗대어 표현함",
      "있는 그대로만 표현함",
      "여러 번 반복해서 말함",
      "전혀 관련 없는 말을 덧붙임",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A34",
    wordKor: "귀결",
    wordHanja: "歸結",
    stem: "'귀결'의 의미로 가장 알맞은 것은?",
    options: [
      "여러 과정 끝에 결국 어떤 결론에 이르게 됨",
      "처음으로 되돌아감",
      "이유를 찾아 나섬",
      "논의를 시작함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A35",
    wordKor: "정당",
    wordHanja: "正當",
    stem: "'정당한 이유'의 예로 알맞은 것은?",
    options: [
      "규칙에 따라 허락받은 행동이다",
      "그냥 하기 싫어서이다",
      "남들도 다 그러기 때문이다",
      "친구가 시켰기 때문이다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A36",
    wordKor: "모순",
    wordHanja: "矛盾",
    stem: "'모순'의 뜻은?",
    options: [
      "말이나 행동이 서로 어긋나 일치하지 않음",
      "완전히 일치함",
      "항상 반복됨",
      "전혀 관련 없음",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A37",
    wordKor: "유추",
    wordHanja: "類推",
    stem: "'유추'의 의미는?",
    options: [
      "비슷한 사례를 바탕으로 짐작함",
      "아무 근거 없이 추측함",
      "다른 사람 말을 그대로 믿음",
      "가장 쉬운 것을 선택함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A38",
    wordKor: "반론",
    wordHanja: "反論",
    stem: "'반론'이란 무엇인가?",
    options: [
      "어떤 주장에 대해 반대 의견을 제시함",
      "그냥 동의함",
      "아무 말도 하지 않음",
      "주제와 상관 없는 말을 함",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A39",
    wordKor: "타당",
    wordHanja: "妥當",
    stem: "'타당하다'는 말의 뜻은?",
    options: [
      "이치에 맞고 옳다",
      "엉뚱하다",
      "틀렸다",
      "아무 의미가 없다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "A40",
    wordKor: "정서",
    wordHanja: "情緖",
    stem: "'정서'의 의미는?",
    options: [
      "사람의 마음에 자리 잡은 감정 상태",
      "근육의 힘",
      "몸의 움직임",
      "목소리의 크기",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
];

export default function HanjaTestPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [skipCount, setSkipCount] = useState(0);

  const [started, setStarted] = useState(false);
  const [remainingTime, setRemainingTime] = useState(TIME_LIMIT);
  const [startActive, setStartActive] = useState(false); // 시작 버튼 클릭 효과용

  const q = questions[current];

  // 타이머
  useEffect(() => {
    if (!started || finished) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished]);

  const applyAnswerAndMoveNext = () => {
    const choice = selected;
    const correctIndex = q.correctIndex;

    let newScore = score;
    let newCorrect = correctCount;
    let newWrong = wrongCount;
    let newSkip = skipCount;

    if (choice === null || choice === 4) {
      // 선택 안 했거나 '모름'
      newSkip += 1;
    } else if (choice === correctIndex) {
      newScore += 1;
      newCorrect += 1;
    } else {
      newScore -= 0.25;
      newWrong += 1;
    }

    setScore(newScore);
    setCorrectCount(newCorrect);
    setWrongCount(newWrong);
    setSkipCount(newSkip);
    setSelected(null);

    if (current >= questions.length - 1) {
      finishTest();
      return;
    }
    setCurrent((prev) => prev + 1);
  };

  const handleNext = () => {
    if (!started || finished) return;
    applyAnswerAndMoveNext();
  };

  const finishTest = () => {
    setFinished(true);
    setStarted(false);
  };

  const resetState = () => {
    setCurrent(0);
    setSelected(null);
    setFinished(false);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setSkipCount(0);
    setRemainingTime(TIME_LIMIT);
  };

  const handleStartClick = () => {
    resetState();
    setStartActive(true);
    setStarted(true);
    setTimeout(() => {
      setStartActive(false);
    }, 120);
  };

  const handleRestart = () => {
    handleStartClick();
  };

  // Enter 키로 다음 문항 이동
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter" && started && !finished) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [started, finished, current, selected, score, correctCount, wrongCount, skipCount]);

  const timePercent = (remainingTime / TIME_LIMIT) * 100;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "24px 12px",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "20px 22px 28px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        }}
      >
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 800,
            marginBottom: "4px",
            color: "#0f172a",
          }}
        >
          한자어 핵심어휘 검사
        </h1>
        <p style={{ fontSize: "14px", color: "#4b5563", marginBottom: "12px" }}>
          5지선다, 5번은 항상 <b>"모름"</b>입니다.
          <br />
          정답 +1점, 오답 -0.25점, 모름 0점으로 채점되며,
          <br />
          <b>답을 선택한 뒤 Enter를 눌러도 다음 문항으로 이동</b>합니다.
        </p>

        {/* 상단 타이머 바 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "16px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#e5e7eb",
              borderRadius: "999px",
              overflow: "hidden",
              height: "14px",
            }}
          >
            <div
              style={{
                width: `${timePercent}%`,
                height: "100%",
                transition: "width 0.3s linear",
                backgroundColor:
                  remainingTime <= 30 ? "#ef4444" : "#0f172a",
              }}
            />
          </div>
          <div
            style={{
              minWidth: "130px",
              textAlign: "right",
              fontWeight: 600,
              fontSize: "13px",
              color: remainingTime <= 30 ? "#b91c1c" : "#111827",
            }}
          >
            남은 시간: {formatTime(remainingTime)}
          </div>
        </div>

        {/* 전체 레이아웃: 왼쪽 테스트/버튼, 오른쪽 설명 */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "stretch",
          }}
        >
          {/* 왼쪽: 시작/문항/결과 영역 */}
          <div
            style={{
              flex: 2,
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "20px 16px 24px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* 시작 전: 파란 정사각형 버튼 (CAI와 동일 느낌) */}
            {!started && !finished && (
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <button
                  onClick={handleStartClick}
                  style={{
                   width: "200px",
                    height: "200px",
                    fontSize: "25px",
                    borderRadius: "24px",
                    border: "none",
                    background:
                      "linear-gradient(135deg, #2563eb, #1d4ed8)",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: 700,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    lineHeight: 1.4,
                    boxShadow: startActive
                      ? "0 0 0 4px rgba(59,130,246,0.7)"
                      : "0 10px 30px rgba(37,99,235,0.55)",
                    transform: startActive ? "scale(1.06)" : "scale(1)",
                    transition:
                      "transform 0.08s ease-out, box-shadow 0.08s ease-out, background 0.12s ease-out",
                  }}
                >
                  테스트
                  <br />
                  시작하기
                </button>
              </div>
            )}

            {/* 진행 중: 문항만, 중간 점수는 숨김 */}
            {started && !finished && (
              <>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#6b7280",
                    marginBottom: "8px",
                  }}
                >
                  문항 {current + 1} / {questions.length}
                </div>

                <div
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    padding: "16px 14px",
                    marginBottom: "14px",
                    backgroundColor: "#f9fafb",
                  }}
                >
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      marginBottom: "6px",
                      color: "#111827",
                    }}
                  >
                    [{q.id}] {q.wordKor} ({q.wordHanja})
                  </div>
                  <div style={{ fontSize: "15px", color: "#111827" }}>
                    {q.stem}
                  </div>
                </div>

                <div style={{ display: "grid", gap: "8px" }}>
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelected(idx)}
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border:
                          selected === idx
                            ? "2px solid #0f172a"
                            : "1px solid #e5e7eb",
                        backgroundColor:
                          selected === idx ? "#e5e7ff" : "white",
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                    >
                      {idx + 1}. {opt}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: "18px",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    onClick={handleNext}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      border: "none",
                      backgroundColor: "#0f172a",
                      color: "white",
                      fontSize: "15px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {current === questions.length - 1 ? "검사 종료" : "다음 문항"}
                  </button>
                </div>
              </>
            )}

            {/* 종료 화면 */}
            {finished && (
              <div style={{ textAlign: "center", paddingTop: "8px" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "#0f172a",
                  }}
                >
                  한자어 검사 결과
                </h2>

                <p style={{ fontSize: "15px", marginBottom: "4px" }}>
                  총 문항 수: <b>{questions.length}</b>
                </p>
                <p style={{ fontSize: "15px", marginBottom: "4px" }}>
                  정답 개수: <b>{correctCount}</b>
                </p>
                <p style={{ fontSize: "15px", marginBottom: "4px" }}>
                  오답 개수: <b>{wrongCount}</b>
                </p>
                <p style={{ fontSize: "15px", marginBottom: "4px" }}>
                  모름/무응답: <b>{skipCount}</b>
                </p>

                <p style={{ fontSize: "16px", marginTop: "8px" }}>
                  최종 점수: <b>{score.toFixed(2)}</b> 점
                </p>

                <button
                  onClick={handleRestart}
                  style={{
                    marginTop: "20px",
                    padding: "10px 20px",
                    borderRadius: "999px",
                    border: "none",
                    backgroundColor: "#2563eb",
                    color: "white",
                    fontSize: "15px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  다시 풀기
                </button>
              </div>
            )}
          </div>

          {/* 오른쪽: 설명 패널 (시작 전 or 종료 후에만 노출) */}
          {(!started || finished) && (
            <div
              style={{
                flex: 1.3,
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                padding: "18px 16px 20px",
                backgroundColor: "#f9fafb",
                fontSize: "14px",
                color: "#4b5563",
              }}
            >
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#111827",
                }}
              >
                검사 안내
              </h3>
              <ul style={{ paddingLeft: "18px", margin: 0, lineHeight: 1.7 }}>
                <li>교과서와 시험에 자주 나오는 핵심 한자어의 의미를 묻는 검사입니다.</li>
                <li>모든 문항은 5지선다이며, 5번은 항상 <b>“모름”</b>입니다.</li>
                <li>정답 +1점, 오답 -0.25점, 모름 0점으로 채점됩니다.</li>
                <li>모르는 문제는 과감히 “모름”을 선택하는 것이 더 유리할 수 있습니다.</li>
                <li>제한 시간은 <b>10분</b>이며, 시간이 끝나면 자동으로 종료됩니다.</li>
              </ul>

              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  marginTop: "16px",
                  marginBottom: "8px",
                  color: "#111827",
                }}
              >
                한자어 검사 의미
              </h3>
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                교과 학습에서 자주 사용하는{" "}
                <b>추상 개념어·학습 어휘·사고 관련 어휘</b>를 얼마나 이해하고 있는지
                진단합니다.
                <br />
                이후 문해력 검사 결과와 함께, <b>읽기 이해력의 기반 어휘 수준</b>을
                해석하는 자료로 활용됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
