"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Sparkles } from "lucide-react";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";

export function VoiceAssistant() {
  const { isListening, transcript, response, toggleListening } = useVoiceAssistant();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {(isListening || transcript || response) && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 w-72 rounded-2xl border border-border/50 bg-background/80 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center space-x-2 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span className="font-semibold tracking-tight">AI Assistant</span>
            </div>
            
            <div className="mt-3 min-h-[60px]">
              {transcript ? (
                <div className="mb-2 text-sm font-medium text-foreground">
                  "{transcript}"
                </div>
              ) : (
                <div className="mb-2 text-sm italic text-muted-foreground">
                  Listening... Try "Open dashboard"
                </div>
              )}
              
              {response && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-lg bg-primary/10 p-2 text-sm text-primary-foreground"
                >
                  {response}
                </motion.div>
              )}
            </div>

            {isListening && (
              <div className="mt-2 flex h-8 items-center justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "100%", "20%"] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut"
                    }}
                    className="w-1 rounded-full bg-primary"
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleListening}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-colors ${
          isListening 
            ? "bg-primary text-primary-foreground" 
            : "bg-background text-foreground border border-border/50 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
        }`}
      >
        {isListening ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
        
        {isListening && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{ scale: [1, 1.5], opacity: [1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </motion.button>
    </div>
  );
}
