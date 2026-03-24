"use client";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";

interface SplashScreenProps {
  finishLoading: () => void;
}

export default function SplashScreen({ finishLoading }: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2500);

    const finishTimer = setTimeout(() => {
      finishLoading();
    }, 2500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [finishLoading]);

  return (
    <div className={`splash-container ${isExiting ? "exit-animation" : ""}`}>
      <div className="splash-bg"></div>

      <div className="logo-wrapper">
        <div className={`pulse-logo ${isExiting ? "logo-fade" : ""}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
             <Home size={80} color="white" strokeWidth={1.5} />
             <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 700, letterSpacing: '2px', margin: 0 }}>EMLAK</h1>
        </div>
      </div>
    </div>
  );
}
