import { NextResponse } from "next/server";

export const revalidate = 3600; // refresca el caché cada hora

export async function GET() {
  const token = process.env.INSTAGRAM_TOKEN;

  if (!token) {
    return NextResponse.json({ error: "Token no configurado" }, { status: 500 });
  }

  const fields = "id,media_type,media_url,thumbnail_url,permalink,timestamp";
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${token}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });

  if (!res.ok) {
    const err = await res.text();
    return NextResponse.json({ error: err }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
