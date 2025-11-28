export default function ReportPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#e5e7eb",
        padding: "24px 12px",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "980px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "18px",
          padding: "22px 24px 28px",
          boxShadow: "0 18px 40px rgba(15,23,42,0.16)",
        }}
      >
        {/* 상단 헤더 */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "16px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              CLQ Test 통합 리포트
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "4px",
              }}
            >
              Core Literacy Quotient · 인지집중(CAI) · 한자어 어휘력 · 문해력 · 메타인지 지수
            </div>
          </div>
          <div
            style={{
              textAlign: "right",
              fontSize: "12px",
              color: "#6b7280",
            }}
          >
            샘플 리포트 · 학원 원장용
            <br />
            생성일: 2025-03-10
          </div>
        </header>

        {/* 학생 기본 정보 + 종합 CLQ Index */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1.6fr",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          {/* 학생 정보 */}
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "12px 14px",
              background:
                "linear-gradient(135deg, rgba(239,246,255,0.9), rgba(248,250,252,0.9))",
              fontSize: "13px",
              color: "#111827",
            }}
          >
            <div
              style={{
                fontWeight: 700,
                marginBottom: "6px",
                fontSize: "14px",
                color: "#0f172a",
              }}
            >
              학생 기본 정보
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0,1fr))",
                rowGap: "4px",
              }}
            >
              <div>
                <b>이름</b> : 김OO
              </div>
              <div>
                <b>학년</b> : 초6
              </div>
              <div>
                <b>검사일</b> : 2025-03-08
              </div>
              <div>
                <b>검사 코드</b> : CLQ-2025-0001
              </div>
            </div>
          </div>

          {/* 종합 CLQ Index */}
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "12px 14px",
              backgroundColor: "#0f172a",
              color: "white",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                opacity: 0.85,
                marginBottom: "4px",
              }}
            >
              종합 CLQ Index (Core Literacy Quotient)
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "8px",
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                }}
              >
                83
              </div>
              <div
                style={{
                  fontSize: "12px",
                  opacity: 0.9,
                }}
              >
                / 100점
              </div>
              <div
                style={{
                  fontSize: "11px",
                  marginLeft: "auto",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.4)",
                  fontWeight: 600,
                }}
              >
                CLQ Level 4 · 상위 30%
              </div>
            </div>
            <p
              style={{
                fontSize: "12px",
                marginTop: "4px",
                marginBottom: 0,
                opacity: 0.9,
                lineHeight: 1.5,
              }}
            >
              집중도(CAI)는 양호하고, 한자어·문해력은 보통 이상 수준입니다.
              <br />
              <b>상위권 진입이 가능한 기반</b>이지만, 꾸준한 어휘·지문 훈련이
              필요합니다.
            </p>
          </div>
        </section>

        {/* 핵심 지수 요약 (메타인지 / 성실도 / 정확도) */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "10px",
            marginBottom: "18px",
          }}
        >
          {/* 메타인지 지수 */}
          <div
            style={{
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              padding: "10px 12px",
              backgroundColor: "#f9fafb",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "4px",
                color: "#0f172a",
              }}
            >
              메타인지 지수
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#6b7280",
                  marginLeft: "4px",
                }}
              >
                (알고 모름 구분)
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                marginBottom: "2px",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#1d4ed8",
                }}
              >
                76
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>
                / 100점 · 적정
              </span>
            </div>
            <p
              style={{
                margin: 0,
                lineHeight: 1.5,
                color: "#4b5563",
              }}
            >
              <b>모름 응답 비율과 오답 비율</b>을 함께 반영한 지수입니다.
              <br />
              대체로 아는 것과 모르는 것을 구분하고 있으나, 일부 영역에서는
              <b> 불확실한데도 찍는 경향</b>이 보입니다.
            </p>
          </div>

          {/* 성실도 지수 */}
          <div
            style={{
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              padding: "10px 12px",
              backgroundColor: "#f9fafb",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "4px",
                color: "#0f172a",
              }}
            >
              성실도 지수
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#6b7280",
                  marginLeft: "4px",
                }}
              >
                (응답 패턴)
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                marginBottom: "2px",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#16a34a",
                }}
              >
                91
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>
                / 100점 · 매우 높음
              </span>
            </div>
            <p
              style={{
                margin: 0,
                lineHeight: 1.5,
                color: "#4b5563",
              }}
            >
              무응답·연속 동일 응답·비현실적 패턴 등을 종합하여 계산한 지수입니다.
              <br />
              검사에 <b>성실히 참여한 것으로 판단</b>되며, 결과를 신뢰할 수 있습니다.
            </p>
          </div>

          {/* 정확도 지수 */}
          <div
            style={{
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              padding: "10px 12px",
              backgroundColor: "#f9fafb",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "4px",
                color: "#0f172a",
              }}
            >
              정확도 지수
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#6b7280",
                  marginLeft: "4px",
                }}
              >
                (정답률 기반)
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                marginBottom: "2px",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#ea580c",
                }}
              >
                82
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>
                / 100점 · 안정
              </span>
            </div>
            <p
              style={{
                margin: 0,
                lineHeight: 1.5,
                color: "#4b5563",
              }}
            >
              정답률과 오답률을 종합한 지수입니다.
              <br />
              <b>기초 난이도에서는 안정적</b>이지만, 난도가 올라가면 실수가 조금
              늘어납니다.
            </p>
          </div>
        </section>

        {/* 영역별 점수 카드 (CAI / 한자어 / 문해력) */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "12px",
            marginBottom: "18px",
          }}
        >
          {/* CAI 카드 */}
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "12px 14px",
              backgroundColor: "white",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "4px",
                alignItems: "baseline",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                CAI 인지집중지수
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#6b7280",
                }}
              >
                척도: 0~100점
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                78
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>/ 100점</span>
              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "11px",
                  color: "#10b981",
                  fontWeight: 600,
                }}
              >
                Level 4 · 상위 32%
              </span>
            </div>

            {/* 막대그래프 느낌 */}
            <div
              style={{
                width: "100%",
                height: "6px",
                borderRadius: "999px",
                backgroundColor: "#e5e7eb",
                overflow: "hidden",
                margin: "8px 0",
              }}
            >
              <div
                style={{
                  width: "78%",
                  height: "100%",
                  borderRadius: "999px",
                  background: "linear-gradient(90deg, #0f172a, #4f46e5)",
                }}
              />
            </div>

            <p
              style={{
                margin: 0,
                color: "#4b5563",
                lineHeight: 1.5,
              }}
            >
              1분 동안 숫자 정보를 처리하는 속도와 정확도가{" "}
              <b>또래 대비 양호한 편</b>입니다.
              <br />
              시험 초반에 약간의 긴장으로 속도가 늦다가 점차 안정되는 패턴을 보여
              <b> 워밍업 루틴</b>을 만들어 주면 도움이 됩니다.
            </p>
          </div>

          {/* 한자어 카드 */}
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "12px 14px",
              backgroundColor: "white",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "4px",
                alignItems: "baseline",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                한자어 핵심어휘
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#6b7280",
                }}
              >
                40문항 · 정답 +1 / 오답 -0.25
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                24
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>/ 40점</span>
              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "11px",
                  color: "#f59e0b",
                  fontWeight: 600,
                }}
              >
                Level 3 · 상위 55%
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: "6px",
                borderRadius: "999px",
                backgroundColor: "#e5e7eb",
                overflow: "hidden",
                margin: "8px 0",
              }}
            >
              <div
                style={{
                  width: "60%",
                  height: "100%",
                  borderRadius: "999px",
                  background: "linear-gradient(90deg, #2563eb, #60a5fa)",
                }}
              />
            </div>

            <p
              style={{
                margin: 0,
                color: "#4b5563",
                lineHeight: 1.5,
              }}
            >
              교과서에 자주 나오는 한자어는 대체로 이해하고 있으나,
              <br />
              <b>추상 개념어·유사 의미 어휘</b>에서 선택이 흔들리는 모습이 일부
              보입니다.
              <br />
              주 1회 <b>핵심 한자어 복습 + 예문 읽기</b>를 권장합니다.
            </p>
          </div>

          {/* 문해력 카드 */}
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "12px 14px",
              backgroundColor: "white",
              fontSize: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "4px",
                alignItems: "baseline",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                문해력 (지문 독해)
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#6b7280",
                }}
              >
                25문항 · 정답 +1 / 오답 -0.25
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                16
              </span>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>/ 25점</span>
              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "11px",
                  color: "#f97316",
                  fontWeight: 600,
                }}
              >
                Level 3 · 상위 48%
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: "6px",
                borderRadius: "999px",
                backgroundColor: "#e5e7eb",
                overflow: "hidden",
                margin: "8px 0",
              }}
            >
              <div
                style={{
                  width: "64%",
                  height: "100%",
                  borderRadius: "999px",
                  background: "linear-gradient(90deg, #16a34a, #4ade80)",
                }}
              />
            </div>

            <p
              style={{
                margin: 0,
                color: "#4b5563",
                lineHeight: 1.5,
              }}
            >
              글의 <b>표면 내용 이해</b>는 안정적이지만,
              <br />
              문단 구조 파악, 내용 사이의 관계 추론, 필자의 의도 파악 등에서는
              약간의 어려움이 있습니다.
              <br />
              요약·구조도 그리기 등 <b>구조적 읽기 훈련</b>이 필요합니다.
            </p>
          </div>
        </section>

        {/* 종합 코멘트 */}
        <section
          style={{
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
            padding: "14px 16px",
            backgroundColor: "#f9fafb",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: "6px",
            }}
          >
            종합 코멘트 및 학습 방향 (샘플 문구)
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: "18px",
              fontSize: "13px",
              color: "#4b5563",
              lineHeight: 1.7,
            }}
          >
            <li>
              <b>집중도(CAI)는 충분히 양호</b>하여, 학습 태도·집중 자체는 큰
              문제가 아닙니다.
            </li>
            <li>
              다만 <b>한자어 어휘력과 문해력은 “보통~중상” 구간</b>으로,
              상위권 성적을 목표로 할 경우{" "}
              <b>어휘·독해 기반을 한 단계 더 올리는 작업</b>이 필요합니다.
            </li>
            <li>
              메타인지 지수는 적정 수준이지만, 틀린 문제 중 일부는{" "}
              <b>모르면서도 찍은 선택</b>이 섞여 있어
              <b> “모르는 것은 모른다고 말하기” 훈련</b>이 함께 가면 좋습니다.
            </li>
            <li>
              주 1~2회 CLQ 유형의 지문·어휘 학습과 함께, 정기적인{" "}
              <b>CLQ Test 재검사</b>를 통해 변화를 추적하는 것을 권장드립니다.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
