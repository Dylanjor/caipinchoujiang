/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "motion/react";
import { Dish } from "../constants";

interface LuckyWheelProps {
  dishes: Dish[];
  onResult: (dish: Dish) => void;
  isSpinning: boolean;
  setIsSpinning: (state: boolean) => void;
}

export default function LuckyWheel({ dishes, onResult, isSpinning, setIsSpinning }: LuckyWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useAnimation();
  const [rotation, setRotation] = useState(0);

  // Draw the wheel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    const radius = size / 2 - 10;
    const segmentAngle = (2 * Math.PI) / dishes.length;

    ctx.clearRect(0, 0, size, size);

    dishes.forEach((dish, i) => {
      const angle = i * segmentAngle;
      
      // Draw segment
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, angle, angle + segmentAngle);
      ctx.closePath();

      // Alternate colors: Traditional Red and Gold palette
      ctx.fillStyle = i % 2 === 0 ? "#B91C1C" : "#D97706";
      ctx.fill();
      
      // Border
      ctx.strokeStyle = "#F5F2ED";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Text
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(angle + segmentAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(dish.name, radius - 20, 5);
      ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(center, center, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "#1A1A1A";
    ctx.fill();
    ctx.strokeStyle = "#F5F2ED";
    ctx.lineWidth = 4;
    ctx.stroke();

  }, [dishes]);

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);

    // Randomize rotation
    const extraSpins = 5 + Math.random() * 5;
    const newRotation = rotation + (extraSpins * 360) + (Math.random() * 360);
    
    await controls.start({
      rotate: newRotation,
      transition: { duration: 4, ease: [0.15, 0, 0.15, 1] }
    });

    setRotation(newRotation % 360);
    setIsSpinning(false);

    // Calculate result
    // The pointer is at the top (negative Y axis), which is 270 degrees or -90 degrees
    // We need to find which segment is at the top.
    // Normalized rotation is how much we rotated clockwise from 0.
    // Segment at 0 is on the right.
    const normalizedRotation = (360 - (newRotation % 360)) % 360;
    // Map the "top" point (270 deg) to the rotation
    const pointerAngle = 270;
    const winningAngle = (pointerAngle + normalizedRotation) % 360;
    const segmentSize = 360 / dishes.length;
    const winningIndex = Math.floor(winningAngle / segmentSize);
    
    onResult(dishes[winningIndex]);
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-red-100 shadow-2xl overflow-hidden">
      {/* Pointer */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
        <div 
          className="w-8 h-10 bg-black rounded-full flex items-center justify-center shadow-lg"
          style={{ clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)" }}
        />
      </div>

      <motion.div
        animate={controls}
        initial={{ rotate: 0 }}
        className="relative z-10"
      >
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="w-full max-w-[320px] sm:max-w-[450px] aspect-square rounded-full shadow-[0_0_50px_rgba(185,28,28,0.2)]"
        />
      </motion.div>

      <button
        id="spin-button"
        disabled={isSpinning}
        onClick={spin}
        className={`mt-12 px-12 py-4 rounded-full font-bold text-xl transition-all shadow-xl active:scale-95 ${
          isSpinning 
          ? "bg-gray-400 text-gray-200 cursor-not-allowed" 
          : "bg-red-700 hover:bg-red-800 text-white cursor-pointer"
        }`}
      >
        {isSpinning ? "正在抽取..." : "立即决定"}
      </button>

      <p className="mt-4 text-gray-500 font-medium tracking-wide text-sm uppercase">20种精品中餐已备好</p>
    </div>
  );
}
