"use server";

export type SignUpState = { message: string } | null;

// 이 함수는 서버에서만 실행됨 · 브라우저는 "이 함수를 실행해 줘" 요청만 보냄
export async function createUser(_prev: SignUpState, formData: FormData): Promise<SignUpState> {
  const email = (formData.get("email") ?? "").toString().trim();
  const password = (formData.get("password") ?? "").toString();

  if (!email || !password) {
    return { message: "이메일과 비밀번호를 입력해주세요." };
  }

  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    return { message: "회원가입 요청이 실패했습니다." };
  }

  return { message: "가입 완료!" };
}