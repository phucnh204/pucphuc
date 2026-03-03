// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    // Gọi API backend login
    const res = await axios.post(`${process.env.API_URL}/auth/login`, {
      username,
      password,
    });

    const { access_token, refresh_token, user } = res.data;

    // Tạo response và lưu cookie
    const response = NextResponse.json({ user });

    // Lưu access_token
    response.cookies.set({
      name: "access_token",
      value: access_token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24, // 1 ngày
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    // Lưu refresh_token
    response.cookies.set({
      name: "refresh_token",
      value: refresh_token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 ngày
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { error: error.response?.data?.message || "Đăng nhập thất bại" },
      { status: 401 }
    );
  }
}
