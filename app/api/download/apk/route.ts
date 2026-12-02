import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ROOT_APK_PATHNAME = "JAIFLIX-universal.apk";
const UPLOADED_FOLDER = "JAIFLIX-universal.apk/";

export async function GET() {
  try {
    const { blobs } = await list({ prefix: ROOT_APK_PATHNAME, limit: 50 });

    const rootApk = blobs.find(
      (blob) => blob.pathname === ROOT_APK_PATHNAME,
    );

    // Use the signed debug APK from the uploaded workflow artifact folder.
    // The universal-unsigned APK is not suitable for installation.
    const nestedDebugApk = blobs.find(
      (blob) =>
        blob.pathname === `${UPLOADED_FOLDER}JAIFLIX-debug.apk`,
    );

    const apk = rootApk ?? nestedDebugApk;

    if (!apk) {
      return new NextResponse(
        "JAIFLIX could not find an installable APK. Upload JAIFLIX-universal.apk to the root of the jaiflix-apk-downloads Blob store, or keep JAIFLIX-debug.apk inside the JAIFLIX-universal.apk folder. Do not use JAIFLIX-universal-unsigned.apk; it is not signed for installation.",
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
