"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

interface SplashScreenProps {
  finishLoading: () => void;
}

export default function SplashScreen({ finishLoading }: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // 2.5 saniye sonra çıkış animasyonunu başlat
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2500);

    // 3 saniye sonra bileşeni tamamen kaldır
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
      <div className="splash-bg">
        <Image
          src="/splash-background.webp"
          alt="Background"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <div className="splash-overlay"></div>
      </div>

      <div className="logo-wrapper">
        <Image
          src="/splash_logo.webp" 
          alt="Yasin Emlak Logo"
          width={150}
          height={70}
          className={`pulse-logo ${isExiting ? "logo-fade" : ""}`}
          priority
        />
      </div>
    </div>
  );
}
