import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const APK_PATHNAME = "JAIFLIX-universal.apk";

export async function GET() {
  try {
    const { blobs } = await list({ prefix: APK_PATHNAME, limit: 10 });
    const apk = blobs.find((blob) => blob.pathname === APK_PATHNAME);

    if (!apk) {
      return new NextResponse(
        "The JAIFLIX Android APK has not been uploaded to Vercel Blob yet. Upload a public file named JAIFLIX-universal.apk to the jaiflix-apk-downloads store, then try again.",
        {
          status: 404,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
          },
        },
      );
    }

    return NextResponse.redirect(`${apk.url}?download=1`, {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("JAIFLIX APK download lookup failed:", error);
    return new NextResponse(
      "The JAIFLIX APK download is temporarily unavailable. Please try again later.",
      {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
