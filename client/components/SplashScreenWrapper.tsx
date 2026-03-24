"use client";
import { useState, useEffect } from "react";
import SplashScreen from "./SplashScreen";

export default function SplashScreenWrapper() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    
    const t = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none", 
      }}
    >
      {}
      <div style={{ pointerEvents: "auto" }}>
        <SplashScreen finishLoading={() => setVisible(false)} />
      </div>
    </div>
  );
}
