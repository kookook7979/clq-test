"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: "검사 개요" },
    { href: "#structure", label: "검사 구성" },
    { href: "#strength", label: "검사 특징" },
    { href: "#usage", label: "활용 방법" },
    { href: "#pricing", label: "학원용 패키지" },
    { href: "#contact", label: "문의" },
  ];

  return (
    <>
      <div
        className="page-root"
        style={{
          minHeight: "100vh",
          backgroundColor: "#f3f4f6",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* 헤더 */}
        <header
          className="header"
          style={{
            backgroundColor: "#0f172a",
            color: "white",
            padding: "12px 24px",
            position: "sticky",
            top: 0,
            zIndex: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: "20px",
              letterSpacing: "0.02em",
            }}
          >
            CLQ Test
          </div>

          {/* 데스크톱 내비게이션 */}
          <nav
            className="desktop-nav"
            style={{ display: "flex", gap: "16px", fontSize: "14px" }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{ color: "white", textDecoration: "none" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* 모바일 햄버거 버튼 */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="메뉴 열기/닫기"
            style={{
              display: "none",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "999px",
              padding: "6px 10px",
              color: "white",
              fontSize: "13px",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: "16px", lineHeight: 1 }}>
              {menuOpen ? "✕" : "☰"}
            </span>
            <span>메뉴</span>
          </button>
        </header>

        {/* 모바일 드롭다운 메뉴 */}
        {menuOpen && (
          <nav
            className="mobile-nav-menu"
            style={{
              backgroundColor: "#0f172a",
              color: "white",
              padding: "8px 18px 10px",
              display: "none",
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "8px 0",
                  fontSize: "14px",
                  textDecoration: "none",
                  color: "white",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* 메인 */}
        <main
          style={{
            maxWidth: "1040px",
            margin: "0 auto",
            padding: "24px 16px 32px",
          }}
        >
          {/* HERO */}
          <section
            style={{
              padding: "32px 0 24px",
            }}
          >
            <h1
              style={{
                fontSize: "30px",
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: "8px",
                lineHeight: 1.3,
              }}
            >
              CLQ Test (Core Literacy Quotient)
            </h1>
            <p
              style={{
                marginTop: "4px",
                color: "#6b7280",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              인지집중(CAI) · 한자어 어휘력 · 실제 문해력을 한 번에 진단하는
              학원 전용 온라인 검사
            </p>

            <p
              style={{
                marginTop: "12px",
                color: "#4b5563",
                fontSize: "15px",
                maxWidth: "640px",
                lineHeight: 1.6,
              }}
            >
              CLQ Test는 학습의 기초 역량인{" "}
              <b>집중력(CAI) · 한자어 기반 어휘력 · 문해력</b>을 통합적으로
              측정하여,
              <br />
              학원에서 <b>신규 상담 · 반편성 · 재원생 관리</b>에 바로 활용할 수
              있도록 설계된 온라인 진단 시스템입니다.
            </p>

            {/* 버튼 영역 */}
            <div
              className="hero-buttons"
              style={{
                marginTop: "22px",
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <a
                href="/cai"
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "#0f172a",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                1단계 CAI 체험하기
              </a>
              <a
                href="/hanja"
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "white",
                  color: "#0f172a",
                  border: "1px solid #0f172a",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                2단계 한자어 검사 체험
              </a>
              <a
                href="/reading"
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "white",
                  color: "#0f172a",
                  border: "1px solid #0f172a",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                3단계 문해력 검사 체험
              </a>
              <a
                href="/report"
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "#4f46e5",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0px 4px 14px rgba(79,70,229,0.4)",
                }}
              >
                📄 리포트 샘플 보기
              </a>
            </div>
          </section>

          {/* 검사 개요 */}
          <section
            id="about"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "10px",
                color: "#0f172a",
              }}
            >
              CLQ Test 개요
            </h2>

            <p
              style={{
                color: "#4b5563",
                fontSize: "15px",
                maxWidth: "720px",
                lineHeight: 1.6,
              }}
            >
              CLQ Test는{" "}
              <b>
                Core Literacy Quotient, 즉 학습의 핵심이 되는 읽기·이해 능력과
                관련된 지수
              </b>
              를 진단하는 검사입니다.
              <br />
              단순 성적이 아니라,
              <b>
                {" "}
                집중력(CAI) · 한자어 기반 어휘력 · 독해·추론·비판을 포함한
                문해력
              </b>
              을 함께 측정합니다.
            </p>
            <ul
              style={{
                marginTop: "10px",
                paddingLeft: "18px",
                color: "#374151",
                fontSize: "14px",
                lineHeight: 1.6,
              }}
            >
              <li>
                <b>1단계: CAI 인지집중지수</b> – 1분 숫자 처리 과제, 집중도·처리
                속도 측정
              </li>
              <li>
                <b>2단계: 한자어 핵심어휘 40문항</b> – 국어와 타 과목 학습의
                뿌리가 되는 한자어 어휘력 진단
              </li>
              <li>
                <b>3단계: 문해력 25문항</b> – 실제 지문 기반의 이해·추론·비판·실용
                문해력 평가
              </li>
            </ul>
          </section>

          {/* 검사 구성 */}
          <section
            id="structure"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "14px",
                color: "#0f172a",
              }}
            >
              CLQ Test 3단계 구성
            </h2>

            <div
              style={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              {/* 카드 1: CAI */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "230px",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "8px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  1단계 · CAI 인지집중지수
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "12px",
                      marginLeft: "4px",
                    }}
                  >
                    (CLQ Test 내 포함)
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  1분 동안 빠르게 제시되는 두 숫자를 더해 <b>1의 자리</b>만
                  입력하는 과제입니다.
                  <br />
                  숫자 정보 처리 속도와 집중도를 함께 측정합니다.
                  <br />
                  <br />
                  · 문항: 최대 60문항
                  <br />· 시간: 1분
                </p>
                <div style={{ flexGrow: 1 }} />
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginTop: "8px",
                  }}
                >
                  결과는 <b>CAI 점수(0~100점)</b>로 제공되며,
                  부주의·집중력 저하 경향 파악에 활용됩니다.
                </p>
              </div>

              {/* 카드 2: 한자어 */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "230px",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "8px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  2단계 · 한자어 핵심어휘 40문항
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  진로(進路), 성찰(省察), 통찰(洞察), 비판(批判) 등
                  <br />
                  교과서와 문제집에 자주 등장하는{" "}
                  <b>핵심 한자어 중심 어휘 검사</b>입니다.
                  <br />
                  <br />
                  · 형식: 5지선다 (5번은 항상 &quot;모름&quot;)
                  <br />
                  · 채점: 정답 +1 / 오답 -0.25 / 모름 0
                </p>
                <div style={{ flexGrow: 1 }} />
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginTop: "8px",
                  }}
                >
                  무작정 찍기를 줄이고,
                  <b> 알고 있는 것과 모르는 것을 구분하는 메타인지</b>까지 함께
                  확인합니다.
                </p>
              </div>

              {/* 카드 3: 문해력 */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "230px",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "8px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  3단계 · 문해력 25문항
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  설명문·정보문·실용문·자료 제시문 등{" "}
                  <b>실제에 가까운 지문</b>을 활용하여,
                  <br />
                  다음 5가지 문해 요소를 평가합니다.
                  <br />
                  · 기초 이해
                  <br />
                  · 구조 파악
                  <br />
                  · 추론
                  <br />
                  · 비판
                  <br />· 실용 문해
                </p>
                <div style={{ flexGrow: 1 }} />
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginTop: "8px",
                  }}
                >
                  단순 암기가 아닌, <b>글을 구조적으로 읽고 의미를 해석하는 힘</b>
                  을 진단합니다.
                </p>
              </div>
            </div>
          </section>

          {/* 검사 특징/장점 */}
          <section
            id="strength"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "10px",
                color: "#0f172a",
              }}
            >
              CLQ Test의 장점
            </h2>

            <div
              style={{
                display: "grid",
                gap: "12px",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                marginTop: "6px",
              }}
            >
              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ① 학원 현장에 맞춘 시간·구성
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>전체 검사 약 20분 내외 진행 가능</li>
                  <li>온라인 링크로 간편 진행, 자동 채점</li>
                  <li>학생·반 단위로 결과 관리 가능(관리자 페이지 확장 예정)</li>
                </ul>
              </div>

              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ② 집중도 + 문해력 통합 진단
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>CAI로 <b>집중도·처리 속도</b> 확인</li>
                  <li>
                    한자어·문해력으로 <b>언어·독해 기반</b> 확인
                  </li>
                  <li>
                    “집중력 문제인지, 문해력 기반 문제인지”를{" "}
                    <b>구분해서 상담</b> 가능
                  </li>
                </ul>
              </div>

              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ③ 모름 선택지로 메타인지 측정
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>모든 객관식 문항에 5번 &quot;모름&quot; 제공</li>
                  <li>오답은 감점 처리 → <b>무조건 찍기 감소</b></li>
                  <li>
                    “내가 모르는 것을 알고 있는지” <b>메타인지 수준</b>까지 함께
                    파악
                  </li>
                </ul>
              </div>

              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ④ 상담용 리포트 제공(개발 중)
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>CAI·한자어·문해력 영역별 점수·레벨 표시</li>
                  <li>향후 전국 단위 <b>백분위·레벨링</b> 제공 예정</li>
                  <li>원장·담임이 바로 설명할 수 있는 요약 코멘트 제공</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 활용 방법 */}
          <section
            id="usage"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "10px",
                color: "#0f172a",
              }}
            >
              학원에서의 활용 방법
            </h2>

            <div
              style={{
                display: "grid",
                gap: "12px",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                marginTop: "6px",
              }}
            >
              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ① 신규 상담·입학 테스트
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>상담 전 온라인으로 CLQ Test 진행</li>
                  <li>
                    CAI + 문해력 프로필을 기반으로 <b>반 배정·수업 제안</b>
                  </li>
                  <li>
                    “감”이 아닌 <b>데이터 기반 상담</b> 가능
                  </li>
                </ul>
              </div>

              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ② 재원생 정기 진단·반편성
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>정기적인 CLQ Test로 <b>변화 추적</b></li>
                  <li>집중도·문해력 레벨별 반편성 근거 자료로 사용</li>
                  <li>집중력 관리가 필요한 학생을 조기 발견</li>
                </ul>
              </div>

              <div
                style={{
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  padding: "14px",
                  backgroundColor: "white",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "15px",
                    color: "#111827",
                  }}
                >
                  ③ 학부모 상담·설명회 자료
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "18px",
                    fontSize: "13px",
                    color: "#4b5563",
                    lineHeight: 1.6,
                  }}
                >
                  <li>
                    “우리 학원은 <b>문해력·집중도까지 진단한다</b>”는 차별점
                    강조
                  </li>
                  <li>
                    리포트 기반으로 <b>구체적인 학습 방향 제시</b>
                  </li>
                  <li>
                    국·수·영 성적 상담을 넘어,{" "}
                    <b>근본이 되는 읽기·이해력 상담</b> 가능
                  </li>
                </ul>
              </div>
            </div>

            {/* 진행 흐름 박스 */}
            <div
              style={{
                marginTop: "18px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                padding: "14px",
                backgroundColor: "white",
                fontSize: "13px",
                color: "#4b5563",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  marginBottom: "6px",
                  fontSize: "15px",
                  color: "#111827",
                }}
              >
                검사 진행 흐름 (학생 기준)
              </div>
              <ol style={{ margin: 0, paddingLeft: "18px", lineHeight: 1.7 }}>
                <li>학원에서 제공한 CLQ Test 접속 링크(또는 코드) 입력</li>
                <li>1단계: CAI 인지집중지수 검사 (1분)</li>
                <li>2단계: 한자어 핵심어휘 40문항 응시</li>
                <li>3단계: 문해력 25문항(지문 독해) 응시</li>
                <li>제출 후 자동 채점 → 원장/담임이 리포트 확인</li>
              </ol>
            </div>
          </section>

          {/* 가격/패키지 */}
          <section
            id="pricing"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "10px",
                color: "#0f172a",
              }}
            >
              학원용 CLQ Test 검사권 패키지 (예시)
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "#4b5563",
                lineHeight: 1.6,
              }}
            >
              검사권 단위로 충전하여{" "}
              <b>입학 테스트 · 정기 문해력 진단 · 상담용 검사</b>로 자유롭게
              활용할 수 있습니다.
            </p>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  marginTop: "14px",
                  width: "100%",
                  minWidth: "520px",
                  borderCollapse: "collapse",
                  fontSize: "14px",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        border: "1px solid #e5e7eb",
                        padding: "8px",
                        backgroundColor: "#e5e7eb",
                        textAlign: "left",
                      }}
                    >
                      패키지
                    </th>
                    <th
                      style={{
                        border: "1px solid #e5e7eb",
                        padding: "8px",
                        backgroundColor: "#e5e7eb",
                        textAlign: "left",
                      }}
                    >
                      포함 검사 수
                    </th>
                    <th
                      style={{
                        border: "1px solid #e5e7eb",
                        padding: "8px",
                        backgroundColor: "#e5e7eb",
                        textAlign: "left",
                      }}
                    >
                      금액 (예시)
                    </th>
                    <th
                      style={{
                        border: "1px solid #e5e7eb",
                        padding: "8px",
                        backgroundColor: "#e5e7eb",
                        textAlign: "left",
                      }}
                    >
                      회당 단가
                    </th>
                    <th
                      style={{
                        border: "1px solid #e5e7eb",
                        padding: "8px",
                        backgroundColor: "#e5e7eb",
                        textAlign: "left",
                      }}
                    >
                      비고
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      CLQ-10
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      10회 검사권
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      80,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      8,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      소규모 체험·파일럿용
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      CLQ-30
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      30회 검사권
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      210,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      7,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      신규 상담 + 재원생 진단 병행
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      CLQ-100
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      100회 검사권
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      600,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      6,000원
                    </td>
                    <td
                      style={{ border: "1px solid #e5e7eb", padding: "8px" }}
                    >
                      중·대형 학원 정기 문해력 진단용
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p
              style={{
                marginTop: "8px",
                fontSize: "12px",
                color: "#6b7280",
              }}
            >
              ※ 상기 금액은 제안용 예시이며, 실제 도입 시 학원 규모·사용량에 따라
              별도 협의 가능합니다.
            </p>
          </section>

          {/* 문의 */}
          <section
            id="contact"
            style={{ padding: "24px 0", borderTop: "1px solid #e5e7eb" }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "10px",
                color: "#0f172a",
              }}
            >
              CLQ Test 학원 도입 문의
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "#4b5563",
                maxWidth: "640px",
                lineHeight: 1.6,
              }}
            >
              아래 항목을 정리하신 뒤, 기존에 사용하시는{" "}
              <b>대표님 연락 채널(전화, 카카오톡, 이메일 등)</b>로 전달해 주시면
              CLQ 담당자가{" "}
              <b>학원 규모와 운영 방식에 맞는 도입 방안을 함께 설계</b>
              해 드립니다.
            </p>
            <div
              style={{
                marginTop: "12px",
                display: "grid",
                gap: "8px",
                maxWidth: "420px",
              }}
            >
              <input
                placeholder="학원명"
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                }}
              />
              <input
                placeholder="담당자 이름"
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                }}
              />
              <input
                placeholder="연락처 (전화번호 / 카카오톡 ID 등)"
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                }}
              />
              <textarea
                placeholder="학생 수, 사용 목적(입학 테스트/정기진단 등)을 간단히 적어 주세요."
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  minHeight: "80px",
                }}
              />
              <p
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginTop: "4px",
                }}
              >
                ※ 현재 데모 페이지이며, 실제 서비스에서는 위 입력란이 서버와
                연동된 문의 폼으로 동작합니다.
              </p>
            </div>
          </section>
        </main>

        {/* 푸터 */}
        <footer
          style={{
            padding: "14px 0 20px",
            textAlign: "center",
            fontSize: "12px",
            color: "#6b7280",
          }}
        >
          © {new Date().getFullYear()} CLQ Test. All rights reserved.
        </footer>
      </div>

      {/* 반응형 스타일 */}
      <style jsx>{`
        @media (max-width: 768px) {
          .header {
            padding: 10px 16px;
          }

          .desktop-nav {
            display: none !important;
          }

          .mobile-nav-toggle {
            display: flex !important;
          }

          .mobile-nav-menu {
            display: block !important;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-buttons a {
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}
