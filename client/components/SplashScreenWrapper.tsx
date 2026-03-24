"use client";
import { useState, useEffect } from "react";
import SplashScreen from "./SplashScreen";

export default function SplashScreenWrapper() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // SplashScreen'in kendi timer'ı zaten 2.5s — biz de biraz sonra DOM'dan kaldırıyoruz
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
        pointerEvents: "none", // overlay altındaki linkler tıklanabilsin
      }}
    >
      {/* pointerEvents geri açıyoruz, splash sürücü gibi üstü kapatmasın ama splash kendi içinde tıklanabilir */}
      <div style={{ pointerEvents: "auto" }}>
        <SplashScreen finishLoading={() => setVisible(false)} />
      </div>
    </div>
  );
}
