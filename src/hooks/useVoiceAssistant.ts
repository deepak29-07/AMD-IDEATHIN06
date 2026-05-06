"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export function useVoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  
  const recognitionRef = useRef<any>(null);
  const router = useRouter();
  const { setTheme, theme } = useTheme();

  useEffect(() => {
    if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const text = event.results[current][0].transcript;
        setTranscript(text);
        processCommand(text);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      // Try to find a nice female voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes("Female") || v.name.includes("Samantha") || v.name.includes("Google US English"));
      if (preferredVoice) utterance.voice = preferredVoice;
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const processCommand = useCallback((command: string) => {
    const lowerCmd = command.toLowerCase();
    
    if (lowerCmd.includes("dashboard")) {
      setResponse("Opening dashboard.");
      speak("Opening dashboard.");
      router.push("/dashboard");
    } else if (lowerCmd.includes("dark mode")) {
      setResponse("Switching to dark mode.");
      speak("Switching to dark mode.");
      setTheme("dark");
    } else if (lowerCmd.includes("light mode")) {
      setResponse("Switching to light mode.");
      speak("Switching to light mode.");
      setTheme("light");
    } else if (lowerCmd.includes("profile")) {
      setResponse("Going to profile.");
      speak("Going to profile.");
      router.push("/dashboard/profile");
    } else if (lowerCmd.includes("logout") || lowerCmd.includes("log out")) {
      setResponse("Logging out.");
      speak("Logging out.");
      router.push("/login");
    } else {
      setResponse("I didn't catch that. Try saying 'open dashboard'.");
      speak("I didn't catch that. Try saying open dashboard.");
    }
  }, [router, setTheme]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript("");
      setResponse("");
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return {
    isListening,
    transcript,
    response,
    toggleListening
  };
}
