"use client";

import { useState, useEffect } from "react";

type Passage = {
  id: string;
  title: string;
  text: string;
};

type Question = {
  id: string;
  passageId: string;
  stem: string;
  options: string[];
  correctIndex: number; // 0~4 (4번은 항상 "모름")
  difficulty: "EASY" | "MID" | "HARD";
  domain: "BASIC" | "STRUCTURE" | "INFERENCE" | "CRITICAL" | "PRACTICAL";
};

const TIME_LIMIT = 600; // 10분 (초 단위)

const passages: Passage[] = [
  {
    id: "P01",
    title: "골목길 도서관",
    text:
      "우리 동네에는 골목길 도서관이 있다. 규모는 작지만 주민들이 자유롭게 책을 읽고 " +
      "빌릴 수 있어 많은 사람이 애용한다. 특히 아이들은 학교에서 돌아오는 길에 자연스럽게 " +
      "들러 책 한두 권을 읽고 간다. 골목길 도서관은 주민들이 책과 더 가까워지도록 도와주며 " +
      "지역의 독서 문화를 확산시키는 중요한 역할을 한다.",
  },
  {
    id: "P02",
    title: "벌들의 의사소통",
    text:
      "벌들은 춤을 통해 서로에게 꽃의 위치를 알려 준다. 팔자 모양으로 움직이는 이 춤은 " +
      "꽃까지의 거리와 방향을 정확하게 전달하는 기능을 한다. 벌 한 마리가 좋은 꽃을 발견하면 " +
      "벌집으로 돌아와 이 춤을 추고 다른 벌들은 그 정보를 바탕으로 꽃을 찾으러 간다. " +
      "인간처럼 말을 하지는 못하지만 벌들은 효율적인 방식으로 정보를 전달하며 협력해 살아간다.",
  },
  {
    id: "P03",
    title: "제주 해녀의 숨비소리",
    text:
      "제주의 해녀들은 바닷속에서 오래 머물기 위해 숨을 참았다가 물 밖으로 나오면 " +
      "특유의 숨비소리를 낸다. 이 소리는 공기를 한꺼번에 들이마시면서 나는 소리로 " +
      "해녀들이 안전하게 작업할 수 있도록 도와준다. 숨비소리는 해녀의 건강 상태나 피로도를 " +
      "알 수 있는 신호가 되기도 하며 제주 지역의 독특한 문화로 자리 잡고 있다.",
  },
  {
    id: "P04",
    title: "청소년 스마트폰 사용 제한",
    text:
      "요즘 청소년들은 스마트폰을 과도하게 사용하는 경우가 많다. 지나친 사용은 " +
      "집중력 저하와 수면 부족 그리고 대면 소통 능력 감소 같은 문제를 일으킬 수 있다. " +
      "따라서 일정 시간 사용을 제한하는 규칙이 필요하다. 물론 스마트폰이 학습이나 정보 검색에 " +
      "도움이 되는 점도 있지만 기본 생활 습관이 무너지지 않도록 균형 잡힌 사용을 돕는 " +
      "제도적 장치가 마련되어야 한다.",
  },
  {
    id: "P05",
    title: "학교 텃밭의 필요성",
    text:
      "학교 텃밭은 학생들이 자연을 가까이에서 경험하고 직접 식물을 기를 수 있는 교육 공간이다. " +
      "텃밭 가꾸기는 단순히 작물을 재배하는 것을 넘어 책임감과 협동심을 기르는 데에도 도움이 된다. " +
      "또한 학생들은 자신의 손으로 키운 작물이 자라는 과정을 보며 성취감을 느낄 수 있다. " +
      "따라서 학교마다 작은 텃밭이라도 마련하여 학생들의 경험을 넓혀 줄 필요가 있다.",
  },
  {
    id: "P06",
    title: "과학관 체험 행사 안내",
    text:
      "과학관 체험 프로그램 안내. 일시는 5월 14일 토요일 오후 2시부터 5시까지이고 " +
      "장소는 OO시 어린이과학관 체험홀이다. 프로그램은 로봇 팔 조작 체험과 간이 전자회로 만들기와 " +
      "기초 드론 조종으로 이루어져 있다. 준비물은 필기도구와 간편한 복장이다. " +
      "참가비는 무료이며 신청은 학교 홈페이지 체험학습 메뉴에서 개별 신청하면 된다.",
  },
  {
    id: "P07",
    title: "학생 독서 시간 변화",
    text:
      "표는 학년별 평일과 주말의 독서 시간을 분 단위로 나타낸 것이다. " +
      "4학년은 평일 22분 주말 35분이고 5학년은 평일 25분 주말 38분이다. " +
      "6학년은 평일 20분 주말 32분이다. 이를 통해 학년별 독서 시간의 차이와 " +
      "주말에 더 오래 책을 읽는 경향을 확인할 수 있다.",
  },
];

const questions: Question[] = [
  {
    id: "B01",
    passageId: "P01",
    domain: "BASIC",
    stem: "골목길 도서관의 역할로 알맞은 것은?",
    options: [
      "주민들의 독서 문화를 확산시킨다",
      "체육 활동을 지도한다",
      "학원을 소개한다",
      "놀이터를 관리한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B02",
    passageId: "P01",
    domain: "STRUCTURE",
    stem: "이 글의 중심 내용으로 가장 적절한 것은?",
    options: [
      "골목길 도서관의 기능과 역할을 설명한다",
      "도서관 이용 시간을 안내한다",
      "아이들의 문제 행동을 소개한다",
      "주민 민원을 나열한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B03",
    passageId: "P01",
    domain: "INFERENCE",
    stem:
      "아이들이 학교에서 돌아오며 도서관을 이용하는 모습을 통해 알 수 있는 것은?",
    options: [
      "책과 자연스럽게 가까워지고 있다",
      "도서관이 멀어 잘 가지 않는다",
      "아이들이 책을 싫어한다",
      "도서관 문이 자주 닫혀 있다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B04",
    passageId: "P02",
    domain: "BASIC",
    stem: "팔자 모양 춤의 역할로 알맞은 것은?",
    options: [
      "꽃의 위치와 거리를 다른 벌들에게 알려 준다",
      "먹이를 저장한다",
      "벌집을 지킨다",
      "여왕벌을 부른다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B05",
    passageId: "P02",
    domain: "STRUCTURE",
    stem: "글에서 팔자 모양 춤의 핵심 기능으로 언급된 것은?",
    options: [
      "거리와 방향을 전달하는 것",
      "벌의 힘을 키우는 것",
      "벌의 색을 바꾸는 것",
      "벌집을 넓히는 것",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B06",
    passageId: "P02",
    domain: "INFERENCE",
    stem: "벌들이 춤으로 의사소통하는 이유로 가장 알맞은 것은?",
    options: [
      "서로 협력하여 효율적으로 꽃을 찾기 위해",
      "말을 할 수 없어 불편해서",
      "꽃이 거의 없어서 경쟁하기 위해",
      "여왕벌이 춤을 좋아해서",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B07",
    passageId: "P02",
    domain: "CRITICAL",
    stem: "벌들의 의사소통 방식을 통해 사람들이 배울 수 있는 점은?",
    options: [
      "서로 협력하고 정보를 잘 나누는 것이 중요하다",
      "몸짓으로만 대화해야 한다",
      "말을 줄여야 한다",
      "혼자서만 행동해야 한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "B08",
    passageId: "P03",
    domain: "BASIC",
    stem: "숨비소리가 나는 가장 직접적인 이유는 무엇인가?",
    options: [
      "공기를 한꺼번에 들이마시기 때문에",
      "해녀들이 노래를 부르기 때문에",
      "해녀들이 서로를 부르기 때문에",
      "물속에서 말을 하기 때문에",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B09",
    passageId: "P03",
    domain: "STRUCTURE",
    stem: "이 글의 중심 내용으로 알맞은 것은?",
    options: [
      "해녀의 숨비소리의 의미와 역할을 설명한다",
      "제주 관광지를 안내한다",
      "바다 생물의 특징을 설명한다",
      "해녀 장비 사용법을 소개한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B10",
    passageId: "P03",
    domain: "INFERENCE",
    stem:
      "숨비소리가 해녀의 건강 상태를 알려주는 신호가 될 수 있다는 말에서 알 수 있는 것은?",
    options: [
      "숨비소리가 약하면 몸이 많이 지쳤을 수 있다",
      "숨비소리가 크면 항상 건강하다",
      "숨비소리가 없으면 건강하다",
      "숨비소리가 크면 아프다는 뜻이다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B11",
    passageId: "P03",
    domain: "CRITICAL",
    stem: "해녀 문화와 숨비소리를 보존해야 하는 이유로 가장 적절한 것은?",
    options: [
      "지역의 전통이자 가치 있는 문화이기 때문이다",
      "관광객이 많기 때문이다",
      "해녀가 힘들게 일하기 때문이다",
      "바다가 위험하기 때문이다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "B12",
    passageId: "P04",
    domain: "BASIC",
    stem: "글에서 스마트폰 과다 사용의 문제점으로 언급되지 않은 것은?",
    options: [
      "집중력 저하",
      "수면 부족",
      "대면 소통 능력 감소",
      "운동 능력 향상",
      "모름",
    ],
    correctIndex: 3,
    difficulty: "EASY",
  },
  {
    id: "B13",
    passageId: "P04",
    domain: "STRUCTURE",
    stem: "이 글의 중심 내용을 가장 잘 나타낸 것은?",
    options: [
      "청소년의 스마트폰 사용을 일정 부분 제한할 필요가 있다",
      "스마트폰 종류를 자세히 소개한다",
      "인터넷 사용 방법을 알려 준다",
      "게임의 장점을 설명한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B14",
    passageId: "P04",
    domain: "CRITICAL",
    stem: "글쓴이의 관점을 가장 잘 나타낸 것은?",
    options: [
      "스마트폰 사용을 제한하는 규칙이 필요하다",
      "스마트폰을 완전히 없애야 한다",
      "스마트폰은 문제를 일으키지 않는다",
      "규칙은 필요 없고 자유롭게 사용해야 한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B15",
    passageId: "P04",
    domain: "INFERENCE",
    stem: "글에 스마트폰의 장점도 함께 언급한 이유로 가장 알맞은 것은?",
    options: [
      "스마트폰의 장단점을 모두 고려한 균형 잡힌 주장을 하기 위해",
      "스마트폰을 홍보하기 위해",
      "문제점을 숨기기 위해",
      "청소년 사용을 적극 권장하기 위해",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "B16",
    passageId: "P05",
    domain: "BASIC",
    stem: "글에 따르면 학교 텃밭의 역할로 알맞은 것은?",
    options: [
      "책임감과 협동심을 기르는 데 도움이 된다",
      "학생들에게 간식을 제공한다",
      "운동 능력을 높여 준다",
      "시험 점수를 올려 준다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B17",
    passageId: "P05",
    domain: "STRUCTURE",
    stem: "이 글의 중심 내용은 무엇인가?",
    options: [
      "학교 텃밭은 교육적으로 가치 있으므로 마련할 필요가 있다",
      "학교 텃밭에 잡초가 많이 자란다",
      "텃밭의 위치를 잘 정해야 한다",
      "작물 가격이 점점 오르고 있다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B18",
    passageId: "P05",
    domain: "INFERENCE",
    stem: "학생들이 텃밭에서 성취감을 느끼는 이유로 알맞은 것은?",
    options: [
      "자신이 가꾼 작물이 자라는 모습을 보기 때문이다",
      "선생님에게 상을 받기 때문이다",
      "친구보다 잘하고 싶기 때문이다",
      "심부름을 하지 않아도 되기 때문이다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B19",
    passageId: "P05",
    domain: "CRITICAL",
    stem: "글쓴이의 주장을 강하게 뒷받침하는 근거로 가장 적절한 것은?",
    options: [
      "학생 성장에 긍정적인 영향을 주는 교육 활동이다",
      "잡초가 빨리 자라 관리가 어렵다",
      "텃밭을 만드는 데 비용이 많이 든다",
      "학생 수가 줄어든다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
  {
    id: "B20",
    passageId: "P06",
    domain: "PRACTICAL",
    stem: "과학관 체험 프로그램이 열리는 날짜는 언제인가?",
    options: [
      "5월 14일 토요일",
      "4월 7일 토요일",
      "6월 1일 토요일",
      "5월 20일 일요일",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B21",
    passageId: "P06",
    domain: "PRACTICAL",
    stem: "안내문을 통해 알 수 있는 사실로 알맞은 것은?",
    options: [
      "참가비는 무료이다",
      "재료비를 따로 내야 한다",
      "반 단위로만 신청해야 한다",
      "현장에서 바로 신청해야 한다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B22",
    passageId: "P06",
    domain: "PRACTICAL",
    stem: "프로그램에 참여하기 위한 준비물로 알맞은 것은?",
    options: [
      "필기도구와 편한 복장",
      "정장과 구두",
      "운동화와 공",
      "신분증과 주민등록등본",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B23",
    passageId: "P07",
    domain: "PRACTICAL",
    stem: "5학년의 주말 독서 시간은 얼마인가?",
    options: ["38분", "22분", "32분", "25분", "모름"],
    correctIndex: 0,
    difficulty: "EASY",
  },
  {
    id: "B24",
    passageId: "P07",
    domain: "PRACTICAL",
    stem: "표에서 가장 독서를 많이 하는 학년은 어디인가?",
    options: ["5학년", "4학년", "6학년", "모두 같다", "모름"],
    correctIndex: 0,
    difficulty: "MID",
  },
  {
    id: "B25",
    passageId: "P07",
    domain: "INFERENCE",
    stem: "표를 바탕으로 알 수 있는 사실로 가장 알맞은 것은?",
    options: [
      "학년이 올라가면서 평일 독서 시간이 줄어들 수 있다",
      "6학년은 평일 독서 시간이 가장 길다",
      "4학년은 주말 독서를 거의 하지 않는다",
      "학년별로 독서 시간에 차이가 없다",
      "모름",
    ],
    correctIndex: 0,
    difficulty: "HARD",
  },
];

export default function ReadingTestPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [skipCount, setSkipCount] = useState(0);

  const [started, setStarted] = useState(false);
  const [remainingTime, setRemainingTime] = useState(TIME_LIMIT);
  const [startActive, setStartActive] = useState(false);

  const q = questions[current];
  const passage = passages.find((p) => p.id === q.passageId)!;

  const timePercent = (remainingTime / TIME_LIMIT) * 100;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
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

  const finishTest = () => {
    setFinished(true);
    setStarted(false);
  };

  // 답 채점 + 다음 문항 이동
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

  const handleStartClick = () => {
    resetState();
    setStartActive(true);
    setTimeout(() => setStartActive(false), 120);
    setStarted(true);
  };

  const handleRestart = () => {
    handleStartClick();
  };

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

  // Enter 키로 다음 문항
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

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "0 12px",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          marginTop: "28px",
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
          문해력 검사 (지문 독해)
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "#4b5563",
            marginBottom: "12px",
            lineHeight: 1.6,
          }}
        >
          지문을 읽고 물음에 답하세요. 5지선다이며, 5번은 항상 <b>"모름"</b>입니다.
          <br />
          정답 +1점, 오답 -0.25점, 모름 0점으로 채점되며,
          <br />
          <b>선택 후 Enter를 눌러도 다음 문항으로 이동합니다.</b>
        </p>

        {/* 타이머 바 */}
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

        {/* 본문 2단 레이아웃 */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "stretch",
          }}
        >
          {/* 왼쪽: 시작 / 진행 / 결과 */}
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
            {/* 시작 전: 정사각형 파란 버튼 */}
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
                    width: "160px",
                    height: "160px",
                    fontSize: "18px",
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
                  테스트 시작
                  <br />
                  하기
                </button>
              </div>
            )}

            {/* 진행 중: 지문 + 문항 (중간 점수 표시 없음) */}
            {started && !finished && (
              <>
                <div
                  style={{
                    marginBottom: "10px",
                    fontSize: "14px",
                    color: "#6b7280",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    문항 {current + 1} / {questions.length} · 지문:{" "}
                    {passage.title}
                  </div>
                </div>

                {/* 지문 */}
                <div
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    padding: "14px",
                    marginBottom: "12px",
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
                    [{passage.id}] {passage.title}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#111827",
                      lineHeight: 1.6,
                    }}
                  >
                    {passage.text}
                  </div>
                </div>

                {/* 문항 */}
                <div
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    padding: "14px",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      marginBottom: "8px",
                      color: "#111827",
                    }}
                  >
                    [{q.id}] 문항
                  </div>
                  <div
                    style={{ fontSize: "15px", color: "#111827", lineHeight: 1.5 }}
                  >
                    {q.stem}
                  </div>
                </div>

                {/* 선택지 */}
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
              <div style={{ marginTop: "12px", textAlign: "center" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "#0f172a",
                  }}
                >
                  문해력 검사 결과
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

          {/* 오른쪽: 설명 패널 (시작 전 / 종료 후에만 표시) */}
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
                <li>짧은 설명문, 정보문, 실용문 등을 읽고 문제를 풉니다.</li>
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
                문해력 검사 의미
              </h3>
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                글의 <b>기초 이해 · 구조 파악 · 추론 · 비판 · 실용 문해</b>를 통합적으로
                측정합니다.
                <br />
                이후 CAI·한자어 검사 결과와 함께, 학생의 <b>읽기 기반 학습 역량</b>을 해석하는
                자료로 활용됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
