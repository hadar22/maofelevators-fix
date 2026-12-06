"use client";

import { useState, useEffect } from "react";
import { 
  Accessibility, 
  X, 
  ZoomIn, 
  ZoomOut, 
  Contrast, 
  MousePointer2,
  Link2,
  RotateCcw,
  Type
} from "lucide-react";
import Link from "next/link";

export function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [bigCursor, setBigCursor] = useState(false);
  const [readableFont, setReadableFont] = useState(false);

  // Load saved preferences
  useEffect(() => {
    const saved = localStorage.getItem("accessibility-settings");
    if (saved) {
      const settings = JSON.parse(saved);
      setFontSize(settings.fontSize || 100);
      setHighContrast(settings.highContrast || false);
      setHighlightLinks(settings.highlightLinks || false);
      setBigCursor(settings.bigCursor || false);
      setReadableFont(settings.readableFont || false);
    }
  }, []);

  // Apply settings
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
    
    document.documentElement.classList.toggle("high-contrast", highContrast);
    document.documentElement.classList.toggle("highlight-links", highlightLinks);
    document.documentElement.classList.toggle("big-cursor", bigCursor);
    document.documentElement.classList.toggle("readable-font", readableFont);

    // Save preferences
    localStorage.setItem("accessibility-settings", JSON.stringify({
      fontSize,
      highContrast,
      highlightLinks,
      bigCursor,
      readableFont
    }));
  }, [fontSize, highContrast, highlightLinks, bigCursor, readableFont]);

  const resetAll = () => {
    setFontSize(100);
    setHighContrast(false);
    setHighlightLinks(false);
    setBigCursor(false);
    setReadableFont(false);
  };

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 10, 150));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 10, 80));
  };

  return (
    <>
      {/* Accessibility Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 p-4 bg-accent text-primary-foreground rounded-full shadow-lg hover:bg-accent/90 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/50"
        aria-label="פתח תפריט נגישות"
        title="נגישות"
      >
        <Accessibility className="w-6 h-6" />
      </button>

      {/* Accessibility Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Panel */}
          <div 
            className="fixed top-0 left-0 h-full w-80 max-w-[90vw] bg-card border-r border-border shadow-2xl z-50 overflow-y-auto"
            role="dialog"
            aria-label="תפריט נגישות"
          >
            {/* Header */}
            <div className="sticky top-0 bg-primary text-primary-foreground p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Accessibility className="w-6 h-6" />
                <h2 className="text-lg font-bold">תפריט נגישות</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-primary-foreground/20 rounded-lg transition-colors"
                aria-label="סגור תפריט נגישות"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Options */}
            <div className="p-4 space-y-4">
              {/* Font Size */}
              <div className="bg-muted rounded-lg p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Type className="w-5 h-5" />
                  גודל טקסט
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={decreaseFontSize}
                    disabled={fontSize <= 80}
                    className="flex-1 p-3 bg-background border border-border rounded-lg hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="הקטן טקסט"
                  >
                    <ZoomOut className="w-5 h-5 mx-auto" />
                  </button>
                  <span className="font-bold text-lg min-w-[60px] text-center">{fontSize}%</span>
                  <button
                    onClick={increaseFontSize}
                    disabled={fontSize >= 150}
                    className="flex-1 p-3 bg-background border border-border rounded-lg hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="הגדל טקסט"
                  >
                    <ZoomIn className="w-5 h-5 mx-auto" />
                  </button>
                </div>
              </div>

              {/* Toggle Options */}
              <div className="space-y-2">
                {/* High Contrast */}
                <button
                  onClick={() => setHighContrast(!highContrast)}
                  className={`w-full p-4 rounded-lg border transition-all flex items-center gap-3 ${
                    highContrast 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-background border-border hover:bg-muted"
                  }`}
                  aria-pressed={highContrast}
                >
                  <Contrast className="w-5 h-5" />
                  <span className="font-medium">ניגודיות גבוהה</span>
                </button>

                {/* Highlight Links */}
                <button
                  onClick={() => setHighlightLinks(!highlightLinks)}
                  className={`w-full p-4 rounded-lg border transition-all flex items-center gap-3 ${
                    highlightLinks 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-background border-border hover:bg-muted"
                  }`}
                  aria-pressed={highlightLinks}
                >
                  <Link2 className="w-5 h-5" />
                  <span className="font-medium">הדגשת קישורים</span>
                </button>

                {/* Big Cursor */}
                <button
                  onClick={() => setBigCursor(!bigCursor)}
                  className={`w-full p-4 rounded-lg border transition-all flex items-center gap-3 ${
                    bigCursor 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-background border-border hover:bg-muted"
                  }`}
                  aria-pressed={bigCursor}
                >
                  <MousePointer2 className="w-5 h-5" />
                  <span className="font-medium">סמן מוגדל</span>
                </button>

                {/* Readable Font */}
                <button
                  onClick={() => setReadableFont(!readableFont)}
                  className={`w-full p-4 rounded-lg border transition-all flex items-center gap-3 ${
                    readableFont 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-background border-border hover:bg-muted"
                  }`}
                  aria-pressed={readableFont}
                >
                  <Type className="w-5 h-5" />
                  <span className="font-medium">פונט קריא</span>
                </button>
              </div>

              {/* Reset Button */}
              <button
                onClick={resetAll}
                className="w-full p-4 bg-muted hover:bg-muted/80 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span className="font-medium">איפוס הגדרות</span>
              </button>

              {/* Link to Accessibility Statement */}
              <Link
                href="/accessibility"
                onClick={() => setIsOpen(false)}
                className="block w-full p-4 bg-[#9b2c2c] hover:bg-[#822727] text-white rounded-lg transition-colors text-center font-medium"
              >
                הצהרת נגישות
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
