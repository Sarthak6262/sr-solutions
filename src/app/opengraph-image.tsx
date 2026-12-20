import { ImageResponse } from "next/og";

export const alt = "SR SOLUTIONS — Software Development & Digital Solutions";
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
          padding: "64px",
          backgroundColor: "#F8FAFC",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(37,99,235,0.12), transparent 45%), radial-gradient(circle at 15% 85%, rgba(124,58,237,0.1), transparent 45%)",
          color: "#101828",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              backgroundColor: "#EFF6FF",
              border: "2px solid #2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#2563EB",
            }}
          >
            SR
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#101828",
              }}
            >
              SR SOLUTIONS
            </span>
            <span
              style={{
                fontSize: "13px",
                letterSpacing: "0.24em",
                color: "#667085",
              }}
            >
              DIGITAL ENGINEERING
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#2563EB",
            }}
          >
            INNOVATION • TECHNOLOGY • DIGITAL EXCELLENCE
          </span>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#101828",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            YOUR IDEAS. OUR CREATIVITY. SMART SOLUTIONS.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E4E7EC",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#667085",
          }}
        >
          <span>
            Websites • Custom Software • Web Applications • UI/UX • Automation
          </span>
          <span style={{ color: "#2563EB", fontWeight: 700 }}>
            START A PROJECT →
          </span>
        </div>
      </div>
    ),
    size
  );
}
