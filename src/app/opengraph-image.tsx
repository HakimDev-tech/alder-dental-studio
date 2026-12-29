import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFCFF",
          padding: "76px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "999px",
              border: "4px solid #60A5FA",
              background: "#EFF6FF",
              display: "flex",
            }}
          />
          <div style={{ fontSize: "30px", fontWeight: 600, color: "#1E293B" }}>
            {SITE_NAME}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 500,
              color: "#1E293B",
              lineHeight: 1.12,
              maxWidth: "960px",
            }}
          >
            {SITE_TAGLINE}
          </div>
          <div style={{ fontSize: "26px", color: "#52637A" }}>
            Preventive · Restorative · Calm First Visits (Demo Concept)
          </div>
        </div>

        <div style={{ width: "200px", height: "8px", borderRadius: "999px", background: "#60A5FA" }} />
      </div>
    ),
    size
  );
}
