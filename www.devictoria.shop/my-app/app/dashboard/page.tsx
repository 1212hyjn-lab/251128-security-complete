"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 카카오/구글 콜백 처리 (대시보드 페이지에서)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    const refreshToken = urlParams.get("refreshToken");
    const success = urlParams.get("success");
    const error = urlParams.get("error");

    if (success === "true" && token) {
      // 로그인 성공
      console.log("로그인 성공! 토큰 저장");
      localStorage.setItem("accessToken", token);
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }

      // URL 정리 (토큰 제거)
      window.history.replaceState({}, document.title, "/dashboard");
    } else if (error) {
      // 로그인 실패
      console.error("로그인 실패:", error);
      alert("로그인 실패: " + decodeURIComponent(error));
      window.history.replaceState({}, document.title, "/");
      router.push("/");
    }
  }, [searchParams, router]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <h1 className="text-3xl font-semibold text-center mb-8 text-gray-800">
          대시보드
        </h1>
        <p className="text-center text-gray-600 mb-8">
          로그인에 성공하셨습니다!
        </p>
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-md font-medium hover:bg-red-700 transition-colors"
        >
          로그아웃
        </button>
      </div>
    </div>
  );
}

