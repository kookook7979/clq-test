"use client";

import { useEffect, useState } from "react";

const TOTAL_ITEMS = 60;
const TIME_LIMIT = 60; // 1분

export default function CAITest() {
  const [left, setLeft] = useState<number>(0);
  const [right, setRight] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [remainingTime, setRemainingTime] = useState(TIME_LIMIT);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const [startActive, setStartActive] = useState(false);
  const [activeDigit, setActiveDigit] = useState<number | null>(null);

  const generateProblem = () => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setLeft(a);
    setRight(b);
  };

  const handleStart = () => {
    setStartActive(true);
    setTimeout(() => setStartActive(false), 120);

    setStarted(true);
    setRemainingTime(TIME_LIMIT);
    setCurrentIndex(1);
    setCorrectCount(0);
    setFinished(false);
    generateProblem();
  };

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

  const handleAnswer = (digit: number) => {
    if (!started || finished) return;

    setActiveDigit(digit);
    setTimeout(() => setActiveDigit(null), 120);

    const correct = (left + right) % 10;

    if (digit === correct) {
      setCorrectCount((prev) => prev + 1);
    }

    if (currentIndex >= TOTAL_ITEMS) {
      finishTest();
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    generateProblem();
  };

  const finishTest = () => {
    setFinished(true);
    setStarted(false);
  };

  const caiScore = Math.round((correctCount / TOTAL_ITEMS) * 100);
  const timePercent = (remainingTime / TIME_LIMIT) * 100;

  return (
    <>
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
            width: "100%",
            maxWidth: "960px",
            margin: "0 auto",
            marginTop: "28px",
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "16px 20px 28px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
          }}
        >
          {/* 타이틀 */}
          <h1
            style={{
              fontSize: "24px",
              fontWeight: 800,
              marginBottom: "6px",
              color: "#0f172a",
            }}
          >
            CAI 집중도 테스트
          </h1>

          <p
            style={{
              fontSize: "14px",
              color: "#4b5563",
              marginBottom: "16px",
              lineHeight: 1.6,
            }}
          >
            한 자리 수 두 개를 더한 뒤, <b>합의 1의 자리 숫자</b>만 빠르게
            선택하세요.
            <br />
            제한 시간은 <b>1분</b>, 최대 <b>60문항</b>입니다.
          </p>

          {/* 타이머 */}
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
                    remainingTime <= 10 ? "#ef4444" : "#0f172a",
                }}
              />
            </div>

            <div
              style={{
                minWidth: "120px",
                textAlign: "right",
                fontWeight: 600,
                color: remainingTime <= 10 ? "#b91c1c" : "#111827",
                fontSize: "13px",
              }}
            >
              남은 시간: {remainingTime}초
            </div>
          </div>

          {/* 본문 2단 레이아웃 (모바일에서 세로로 쌓이도록 class 적용) */}
          <div
            className="clq-test-layout"
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "stretch",
            }}
          >
            {/* 테스트 영역 */}
            <div
              style={{
                flex: 2,
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                padding: "20px 18px 24px",
              }}
            >
              {/* 시작 전 화면 */}
              {!started && !finished && (
                <div
                  style={{
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={handleStart}
                    style={{
                      width: "160px",
                      height: "160px",
                      fontSize: "18px",
                      borderRadius: "22px",
                      border: "none",
                      background:
                        "linear-gradient(135deg,#2563eb,#1d4ed8)",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: 700,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      lineHeight: 1.4,
                      boxShadow:
                        startActive
                          ? "0 0 0 4px rgba(59,130,246,0.6)"
                          : "0 12px 28px rgba(37,99,235,0.45)",
                      transform: startActive ? "scale(1.06)" : "scale(1)",
                      transition: "0.1s",
                    }}
                  >
                    테스트
                    <br />
                    시작하기
                  </button>
                </div>
              )}

              {/* 진행 중 */}
              {started && !finished && (
                <>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#6b7280",
                      marginBottom: "10px",
                    }}
                  >
                    문제 {currentIndex} / {TOTAL_ITEMS}
                  </div>

                  <div
                    style={{
                      marginTop: "8px",
                      fontSize: "56px",
                      fontWeight: 800,
                      textAlign: "center",
                      color: "#111827",
                      letterSpacing: "2px",
                    }}
                  >
                    {left} + {right}
                  </div>

                  {/* 숫자 버튼 */}
                  <div
                    style={{
                      marginTop: "24px",
                      display: "grid",
                      gridTemplateColumns: "repeat(5,1fr)",
                      gap: "10px",
                    }}
                  >
                    {Array.from({ length: 10 }, (_, i) => i).map((num) => (
                      <button
                        key={num}
                        onClick={() => handleAnswer(num)}
                        style={{
                          padding: "12px 0",
                          fontSize: "20px",
                          fontWeight: 700,
                          borderRadius: "12px",
                          backgroundColor: "white",
                          border: "1px solid #d1d5db",
                          cursor: "pointer",
                          boxShadow:
                            activeDigit === num
                              ? "0 0 0 3px rgba(37,99,235,0.55)"
                              : "0 2px 6px rgba(0,0,0,0.06)",
                          transform:
                            activeDigit === num ? "scale(1.06)" : "scale(1)",
                          transition: "0.09s",
                        }}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* 종료 화면 */}
              {finished && (
                <div style={{ textAlign: "center", paddingTop: "10px" }}>
                  <h2
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      marginBottom: "10px",
                    }}
                  >
                    테스트 종료
                  </h2>
                  <p style={{ fontSize: "18px" }}>
                    정답 수: <b>{correctCount}</b> / {TOTAL_ITEMS}
                  </p>
                  <p style={{ fontSize: "18px" }}>
                    CAI 점수: <b>{caiScore}</b>
                  </p>

                  <button
                    onClick={handleStart}
                    style={{
                      marginTop: "20px",
                      padding: "10px 22px",
                      backgroundColor: "#2563eb",
                      color: "white",
                      borderRadius: "999px",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    다시 검사하기
                  </button>
                </div>
              )}
            </div>

            {/* 오른쪽 설명 패널 – 시작 전/종료 후에만 보이게 */}
            {(!started || finished) && (
              <div
                className="clq-info-panel"
                style={{
                  flex: 1.2,
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "18px 16px",
                  backgroundColor: "#f9fafb",
                  fontSize: "14px",
                  color: "#4b5563",
                  lineHeight: 1.7,
                }}
              >
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    marginBottom: "10px",
                    color: "#111827",
                  }}
                >
                  검사 안내
                </h3>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>한 자리 수 두 개를 더한 뒤 1의 자리만 고릅니다.</li>
                  <li>
                    예: 7 + 8 = 15 → <b>5</b>
                  </li>
                  <li>총 60문항이며 제한 시간은 1분입니다.</li>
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
                  CAI(인지집중지수)
                </h3>
                <p>
                  제한된 시간 동안 숫자를 빠르고 정확하게 처리하는 능력을
                  평가합니다.
                  <br />
                  이후 CLQ 리포트에서 집중도 해석의 핵심 지표로 사용됩니다.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 📱 모바일에서 테스트/설명 박스를 세로로 쌓이게 하는 스타일 */}
      <style jsx>{`
        @media (max-width: 768px) {
          .clq-test-layout {
            flex-direction: column;
          }

          .clq-info-panel {
            margin-top: 12px;
          }
        }
      `}</style>
    </>
  );
}
