import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F7F4EE",
        borderRadius: "9px",
        border: "1px solid #E4DED4",
        fontFamily: "sans-serif",
        fontSize: "19px",
        fontWeight: 700,
        letterSpacing: "-0.04em",
      }}
    >
      <span style={{ color: "#22231F" }}>R</span>
      <span style={{ color: "#72503E" }}>.</span>
    </div>,
    size,
  );
}
