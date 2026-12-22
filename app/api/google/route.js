import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(request) {
  const useNewCaptcha = Boolean(process.env.RECAPTCHA_SITE_KEY || process.env.RECAPTCHA_SECRET_KEY);
  const secret_key = useNewCaptcha ? process.env.RECAPTCHA_SECRET_KEY : process.env.NEXT_PUBLIC_RECAPTCHA_SECRET_KEY;

  try {
    const { token } = await request.json();
    if (!secret_key || typeof token !== 'string' || !token) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
    const params = new URLSearchParams({ secret: secret_key, response: token });
    const res = await axios.post('https://www.google.com/recaptcha/api/siteverify', params);
    if (res.data.success) {
      return NextResponse.json({
        message: "Captcha verification success!!",
        success: true,
      })
    };

    return NextResponse.json({
      error: "Captcha verification failed!",
      success: false,
    }, { status: 500 });
  } catch (error) {
    return NextResponse.json({
      error: "Captcha verification failed!",
      success: false,
    }, { status: 500 });
  }
}