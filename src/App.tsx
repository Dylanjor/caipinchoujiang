/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Utensils, Search, ExternalLink, RefreshCw, X } from "lucide-react";
import { DISHES, Dish } from "./constants";
import LuckyWheel from "./components/LuckyWheel";

export default function App() {
  const [result, setResult] = useState<Dish | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  const handleResult = (dish: Dish) => {
    setResult(dish);
    setShowResultModal(true);
    
    // Celebratory confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#B91C1C", "#D97706", "#F5F2ED"]
    });
  };

  const closeModal = () => {
    setShowResultModal(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] font-sans selection:bg-red-100 selection:text-red-900 overflow-x-hidden">
      {/* Decorative Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] aspect-square border-[40px] border-red-800 rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] aspect-square border-[20px] border-red-800 rounded-full" />
      </div>

      <header className="relative z-10 pt-12 pb-8 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 bg-red-50 rounded-full border border-red-100 text-red-700 text-sm font-semibold tracking-wider uppercase mb-4"
        >
          <Utensils size={14} />
          <span>决定今日口味</span>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-black tracking-tighter mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          今日吃啥？
        </motion.h1>
        
        <motion.p 
          className="text-gray-500 max-w-md mx-auto text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          不再为午餐/晚餐发愁。内置20款精选中国人气菜品，转动轮盘，把决定权交给运气。
        </motion.p>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pb-24 flex flex-col items-center">
        <div className="w-full flex justify-center py-8">
          <LuckyWheel 
            dishes={DISHES} 
            onResult={handleResult} 
            isSpinning={isSpinning}
            setIsSpinning={setIsSpinning}
          />
        </div>

        {/* Categories Section */}
        <div className="mt-16 w-full grid grid-cols-2 md:grid-cols-4 gap-4">
          {["川菜精华", "北方家常", "粤点真味", "各地小吃"].map((cat, i) => (
            <motion.div 
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center"
            >
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-3">
                <Utensils size={20} />
              </div>
              <h3 className="font-bold text-gray-800">{cat}</h3>
              <p className="text-xs text-gray-400 mt-1">深度涵盖各类特色</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="py-12 border-t border-gray-100 px-6 text-center text-gray-400 text-sm">
        <p>© 2024 中餐美食转盘 · 让决策更简单</p>
        <p className="mt-2 flex items-center justify-center space-x-2 uppercase tracking-widest text-[10px]">
          <span>Made for Foodies</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>One Tap to Delivery</span>
        </p>
      </footer>

      {/* Result Modal */}
      <AnimatePresence>
        {showResultModal && result && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="p-8 sm:p-12">
                <div className="flex flex-col items-center text-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
                    className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6"
                  >
                    <Utensils size={40} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-2 block">{result.category} · 精选推荐</span>
                    <h2 className="text-5xl font-black mb-4 tracking-tight">{result.name}</h2>
                    <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-sm mx-auto">
                      {result.description}
                    </p>
                  </motion.div>

                  <div className="w-full flex flex-col sm:flex-row gap-4">
                    <a
                      href={result.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 bg-red-700 hover:bg-red-800 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-red-200 active:scale-95"
                    >
                      <Search size={20} />
                      <span>外卖搜索 (百度)</span>
                      <ExternalLink size={16} />
                    </a>
                    
                    <button
                      onClick={() => {
                        setShowResultModal(false);
                        // Trigger spin again logic if needed or just close
                      }}
                      className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 rounded-2xl transition-all active:scale-95"
                    >
                      <RefreshCw size={20} />
                      <span>不满意，再抽一次</span>
                    </button>
                  </div>

                  <p className="mt-6 text-gray-400 text-sm italic">
                    点击“外卖搜索”后，可在页面中直接查找附近餐厅
                  </p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="h-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
