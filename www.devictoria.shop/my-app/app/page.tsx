"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);

  // URL에서 에러 파라미터 확인 (로그인 실패 시)
  useEffect(() => {
    const error = searchParams.get("error");
    if (error) {
      // 로그인 실패
      console.error("로그인 실패:", error);
      alert("로그인 실패: " + decodeURIComponent(error));
      window.history.replaceState({}, document.title, "/");
    }
  }, [searchParams]);

  const handleLogin = () => {
    alert("로그인 성공!");
    router.push("/dashboard");
  };

  const handleKakaoLogin = async () => {
    try {
      console.log("카카오 로그인 시작...");

      // 백엔드에서 카카오 인증 URL 받기
      const response = await fetch("http://localhost:8080/api/auth/kakao/start", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("서버 응답 오류");
      }

      const data = await response.json();
      console.log("받은 데이터:", data);

      if (data.authUrl) {
        // 받은 URL로 리다이렉트 (카카오 인증 페이지로 이동)
        console.log("카카오 인증 페이지로 이동:", data.authUrl);
        window.location.href = data.authUrl; // ⚠️ 이게 없으면 대시보드로 바로 감!
      } else {
        alert("카카오 로그인 시작 실패: " + (data.error || "알 수 없는 오류"));
      }
    } catch (error) {
      console.error("카카오 로그인 오류:", error);
      alert("카카오 로그인 중 오류가 발생했습니다: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  const handleGoogleLogin = async () => {
    try {
      console.log("구글 로그인 시작...");

      // 백엔드에서 구글 인증 URL 받기
      const response = await fetch("http://localhost:8080/api/auth/google/start", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("서버 응답 오류");
      }

      const data = await response.json();
      console.log("받은 데이터:", data);

      if (data.authUrl) {
        // 받은 URL로 리다이렉트 (구글 인증 페이지로 이동)
        console.log("구글 인증 페이지로 이동:", data.authUrl);
        window.location.href = data.authUrl; // ⚠️ 이게 없으면 대시보드로 바로 감!
      } else {
        alert("구글 로그인 시작 실패: " + (data.error || "알 수 없는 오류"));
      }
    } catch (error) {
      console.error("구글 로그인 오류:", error);
      alert("구글 로그인 중 오류가 발생했습니다: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  const handleNaverLogin = async () => {
    try {
      console.log("네이버 로그인 시작...");

      // 백엔드에서 네이버 인증 URL 받기
      const response = await fetch("http://localhost:8080/api/auth/naver/start", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("서버 응답 오류");
      }

      const data = await response.json();
      console.log("받은 데이터:", data);

      if (data.authUrl) {
        // 받은 URL로 리다이렉트 (네이버 인증 페이지로 이동)
        console.log("네이버 인증 페이지로 이동:", data.authUrl);
        window.location.href = data.authUrl; // ⚠️ 이게 없으면 대시보드로 바로 감!
      } else {
        alert("네이버 로그인 시작 실패: " + (data.error || "알 수 없는 오류"));
      }
    } catch (error) {
      console.error("네이버 로그인 오류:", error);
      alert("네이버 로그인 중 오류가 발생했습니다: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      {/* 모달 오버레이 */}
      <div className="fixed inset-0 bg-black/20 flex items-center justify-center p-4">
        {/* 모달 컨테이너 */}
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative">
          {/* 닫기 버튼 */}
          <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-xl font-light">
            ×
          </button>

          {/* 제목 */}
          <h2 className="text-2xl font-semibold text-center mb-2 text-gray-800">
            로그인 또는 회원가입
          </h2>

          {/* 인사말 */}
          <p className="text-center text-gray-600 mb-8 text-sm">
            위니브에서 여러분의 궁금증을 해결하세요! :)
          </p>

          {/* ID 입력 필드 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              아이디
            </label>
            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="아이디를 입력하세요"
            />
          </div>

          {/* 비밀번호 입력 필드 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              비밀번호
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="비밀번호를 입력하세요"
            />
          </div>

          {/* 로그인 상태 유지 체크박스 */}
          <div className="mb-6 flex items-center">
            <input
              type="checkbox"
              id="keepLoggedIn"
              checked={keepLoggedIn}
              onChange={(e) => setKeepLoggedIn(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="keepLoggedIn" className="ml-2 text-sm text-gray-700">
              로그인 상태 유지
            </label>
          </div>

          {/* 로그인 버튼 */}
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition-colors mb-4"
          >
            로그인
          </button>

          {/* 회원가입 및 찾기 링크 */}
          <div className="flex justify-center items-center gap-4 mb-6 text-sm">
            <a href="#" className="text-gray-600 hover:text-gray-800">
              회원가입
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              아이디/비밀번호 찾기
            </a>
          </div>

          {/* 구분선 */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">또는</span>
            </div>
          </div>

          {/* 소셜 로그인 버튼들 */}
          <div className="space-y-3">
            {/* Google 로그인 */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">
                구글 계정으로 로그인
              </span>
            </button>

            {/* Facebook 로그인 */}
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="#1877F2" className="w-5 h-5">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">
                페이스북 계정으로 로그인
              </span>
            </button>

            {/* Naver 로그인 */}
            <button
              onClick={handleNaverLogin}
              className="w-full flex items-center justify-center gap-3 py-3 border border-green-400 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path
                    fill="#03C75A"
                    d="M16.273 12.845L7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845z"
                  />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">
                네이버 계정으로 로그인
              </span>
            </button>

            {/* KakaoTalk 로그인 */}
            <button
              onClick={handleKakaoLogin}
              className="w-full flex items-center justify-center gap-3 py-3 border border-yellow-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path
                    fill="#FEE500"
                    d="M12 3C6.477 3 2 6.477 2 11c0 2.558 1.523 4.85 3.895 6.263L5.5 21l3.895-1.447C10.5 20.5 11.25 20.75 12 20.75c5.523 0 10-3.477 10-7.75C22 6.477 17.523 3 12 3z"
                  />
                  <path
                    fill="#000000"
                    d="M12 4C7.03 4 3 7.03 3 11c0 2.25 1.35 4.25 3.45 5.5L6 20l3.5-1.3c.5.1 1 .15 1.5.15 4.97 0 9-3.03 9-6.75C20 7.03 16.97 4 12 4z"
                  />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">
                카카오톡 계정으로 로그인
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
