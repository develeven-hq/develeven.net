import { ImageResponse } from "next/og";

export const alt = "DevEleven - Independent Engineering Studio";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#111318",
          color: "#ffffff",
          padding: "56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #2a2f3d",
            borderRadius: "28px",
            padding: "52px",
            backgroundColor: "#161a23",
          }}
        >
          {/* Brand Mark Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              11
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              DevEleven
            </span>
          </div>

          {/* Main Headline & Subtitle */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "900px",
            }}
          >
            <div
              style={{
                fontSize: "64px",
                fontWeight: 500,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              Ambitious ideas, precisely engineered.
            </div>
            <div
              style={{
                fontSize: "26px",
                fontWeight: 400,
                lineHeight: 1.4,
                color: "#a3abb9",
              }}
            >
              Websites, custom software, and games built to last.
            </div>
          </div>

          {/* Bottom Utility Bar */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #2a2f3d",
              paddingTop: "24px",
              fontSize: "20px",
              color: "#a3abb9",
            }}
          >
            <span>Independent Engineering Studio</span>
            <span style={{ color: "#ffffff" }}>develeven.net</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
