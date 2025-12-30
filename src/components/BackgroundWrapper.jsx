import "../styles/background.css";

export default function BackgroundWrapper({ type, children }) {
  return (
    <div className={`background background-${type || "default"}`}>
      {children}
    </div>
  );
}
