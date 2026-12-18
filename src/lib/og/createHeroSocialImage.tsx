import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const HERO_SOCIAL_SIZE = {
  width: 1200,
  height: 630,
};

/**
 * Generates a static 1200x630 Hero Studio social preview card (`OpenGraph` & `Twitter`)
 * matching the live above-the-fold Hero aesthetic (`#090D10`, `#DDA15E`, `#2A6F7D`, Fraunces,
 * `ID` monogram, studio cutout portrait, and engineering KPIs).
 */
export async function createHeroSocialImage() {
  const root = process.cwd();

  const [
    frauncesBold,
    frauncesItalic,
    jakartaRegular,
    jakartaSemiBold,
    jakartaBold,
    monoSemiBold,
    portraitBuffer,
  ] = await Promise.all([
    readFile(join(root, "src/assets/og-fonts/Fraunces-700-normal.ttf")),
    readFile(join(root, "src/assets/og-fonts/Fraunces-600-italic.ttf")),
    readFile(join(root, "src/assets/og-fonts/PlusJakartaSans-400-normal.ttf")),
    readFile(join(root, "src/assets/og-fonts/PlusJakartaSans-600-normal.ttf")),
    readFile(join(root, "src/assets/og-fonts/PlusJakartaSans-700-normal.ttf")),
    readFile(join(root, "src/assets/og-fonts/JetBrainsMono-600-normal.ttf")),
    readFile(join(root, "src/assets/og-hero-portrait.png")),
  ]);

  const portraitDataUri = `data:image/png;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#090D10",
          color: "#F3F5F6",
          fontFamily: "Plus Jakarta Sans",
          overflow: "hidden",
          padding: "32px 48px 0 48px",
        }}
      >
        {/* Top-Right Champagne Gold & Top-Left Petrol Teal Ambient Glows */}
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-140px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(221,161,94,0.22) 0%, rgba(221,161,94,0) 68%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-180px",
            left: "-120px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(42,111,125,0.28) 0%, rgba(42,111,125,0) 68%)",
            display: "flex",
          }}
        />

        {/* Centered Studio Rim Glow Behind Portrait */}
        <div
          style={{
            position: "absolute",
            left: "340px",
            bottom: "-40px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.05)",
            background:
              "radial-gradient(circle, rgba(42,111,125,0.24) 0%, rgba(221,161,94,0.12) 48%, rgba(9,13,16,0) 74%)",
            display: "flex",
          }}
        />

        {/* Sweeping Bottom Golden Horizon Arc (subtle base curve beneath content) */}
        <div
          style={{
            position: "absolute",
            left: "-180px",
            bottom: "-445px",
            width: "1560px",
            height: "485px",
            borderRadius: "9999px",
            borderTop: "1.5px solid rgba(221,161,94,0.4)",
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.14) 0%, rgba(42,111,125,0.08) 45%, rgba(9,13,16,0) 75%)",
            display: "flex",
          }}
        />

        {/* Top Chrome Bar: Brand Monogram + Live URL Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
              <rect
                x="1.5"
                y="1.5"
                width="37"
                height="37"
                rx="10"
                fill="#0B1116"
                stroke="#2A6F7D"
                strokeWidth="1.5"
              />
              <rect x="7.5" y="10.5" width="4.4" height="19" rx="1.1" fill="#F3F5F6" />
              <path
                d="M15.6 10.5H22.4C29.1 10.5 33.4 14.3 33.4 20C33.4 25.7 29.1 29.5 22.4 29.5H15.6V25.4H22C26.4 25.4 29 23.3 29 20C29 16.7 26.4 14.6 22 14.6H15.6V10.5Z"
                fill="#DDA15E"
              />
              <path
                d="M15.6 16.3H19.4L23.1 20L19.4 23.7H15.6V16.3Z"
                fill="#46A1B3"
              />
            </svg>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "18px" }}>
              <span style={{ fontWeight: 700, color: "#F3F5F6" }}>Ibrahim</span>
              <span
                style={{
                  fontFamily: "Fraunces",
                  fontStyle: "italic",
                  fontWeight: 600,
                  color: "#DDA15E",
                }}
              >
                Dawood
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16,23,29,0.92)",
              border: "1px solid rgba(255,255,255,0.12)",
              fontFamily: "JetBrains Mono",
              fontSize: "12px",
              color: "#98A8B3",
            }}
          >
            <div
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "9999px",
                backgroundColor: "#34D399",
                display: "flex",
              }}
            />
            <span>ibrahimdawood.vercel.app</span>
          </div>
        </div>

        {/* Monumental Hero Display Title & Split Role Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            marginTop: "6px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontFamily: "JetBrains Mono",
              fontSize: "12px",
              letterSpacing: "0.24em",
              color: "#98A8B3",
              marginBottom: "8px",
            }}
          >
            <span>SPEC-DRIVEN ARCHITECTURE · MOBILE · POS · HYBRID AI</span>
          </div>

          <div
            style={{
              fontFamily: "Fraunces",
              fontWeight: 700,
              fontSize: "76px",
              lineHeight: 0.96,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
              display: "flex",
            }}
          >
            IBRAHIM DAWOOD
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 72px 0 72px",
              position: "relative",
            }}
          >
            <div
              style={{
                fontFamily: "Fraunces",
                fontWeight: 700,
                fontSize: "26px",
                letterSpacing: "0.22em",
                color: "rgba(229,231,235,0.88)",
                display: "flex",
              }}
            >
              SOFTWARE
            </div>
            <div
              style={{
                fontFamily: "Fraunces",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "28px",
                letterSpacing: "0.18em",
                color: "#DDA15E",
                display: "flex",
              }}
            >
              ENGINEER
            </div>
          </div>
        </div>

        {/* Lower 3-Column Editorial Stage */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            position: "relative",
            flex: 1,
          }}
        >
          {/* Left Column: Availability, Value Pitch & CTA Pill */}
          <div
            style={{
              width: "355px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              paddingBottom: "38px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: "8px",
                padding: "6px 12px",
                borderRadius: "9999px",
                backgroundColor: "rgba(16,23,29,0.92)",
                border: "1px solid rgba(255,255,255,0.12)",
                fontFamily: "JetBrains Mono",
                fontSize: "11px",
                color: "#E9B97E",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "9999px",
                  backgroundColor: "#34D399",
                  display: "flex",
                }}
              />
              <span>Co-Founder & Tech Lead @ Mot7km</span>
            </div>

            <div
              style={{
                fontSize: "15.5px",
                lineHeight: 1.5,
                color: "#E5E7EB",
                display: "flex",
              }}
            >
              Shipping resilient, offline-first Mobile, Desktop POS & AI-powered products with Clean Architecture.
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "2px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "9px 18px",
                  borderRadius: "9999px",
                  backgroundColor: "#DDA15E",
                  color: "#090D10",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>Start a Project</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17L17 7M17 7H8M17 7V16"
                    stroke="#090D10"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: "JetBrains Mono",
                  fontSize: "11.5px",
                  color: "#98A8B3",
                  display: "flex",
                }}
              >
                Mot7km · StudySync · Noorak
              </div>
            </div>
          </div>

          {/* Right Column: Quote, Location & 3 KPI Pillars */}
          <div
            style={{
              width: "355px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              textAlign: "right",
              gap: "12px",
              paddingBottom: "38px",
            }}
          >
            <div
              style={{
                fontSize: "15.5px",
                lineHeight: 1.45,
                color: "#E5E7EB",
                display: "flex",
              }}
            >
              “Clean architecture. Offline-ready. Built to scale.”
            </div>

            <div
              style={{
                fontFamily: "JetBrains Mono",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#98A8B3",
                display: "flex",
              }}
            >
              ISMAILIA · EGYPT (EET)
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                paddingTop: "12px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: "17px", fontWeight: 700, color: "#DDA15E" }}>
                  3+
                </span>
                <span style={{ fontSize: "11px", color: "#9CA3AF" }}>Flagship Apps</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: "17px", fontWeight: 700, color: "#DDA15E" }}>
                  16,674
                </span>
                <span style={{ fontSize: "11px", color: "#9CA3AF" }}>Offline FTS5</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: "17px", fontWeight: 700, color: "#DDA15E" }}>
                  60 FPS
                </span>
                <span style={{ fontSize: "11px", color: "#9CA3AF" }}>Native Perf</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Hero Studio Cutout Rising Into Title Stage */}
        <div
          style={{
            position: "absolute",
            left: "458px",
            bottom: "-10px",
            width: "284px",
            height: "505px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitDataUri}
            alt="Ibrahim Dawood"
            width={284}
            height={505}
            style={{
              width: "284px",
              height: "505px",
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "-24px",
              right: "-24px",
              bottom: 0,
              height: "115px",
              background:
                "linear-gradient(to top, #090D10 14%, rgba(9,13,16,0.72) 48%, rgba(9,13,16,0) 100%)",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    {
      ...HERO_SOCIAL_SIZE,
      fonts: [
        {
          name: "Fraunces",
          data: frauncesBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "Fraunces",
          data: frauncesItalic,
          style: "italic",
          weight: 600,
        },
        {
          name: "Plus Jakarta Sans",
          data: jakartaRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Plus Jakarta Sans",
          data: jakartaSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Plus Jakarta Sans",
          data: jakartaBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "JetBrains Mono",
          data: monoSemiBold,
          style: "normal",
          weight: 600,
        },
      ],
    }
  );
}
