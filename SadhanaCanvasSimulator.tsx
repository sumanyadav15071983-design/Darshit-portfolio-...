/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent } from "react";
import { Sparkles, Grid, RotateCw, Trash2, Eye, Compass, Moon } from "lucide-react";

type CanvasMode = "mandala" | "lippan" | "gilding";

interface MirrorPiece {
  id: number;
  x: number;
  y: number;
  size: number;
  shape: "circle" | "diamond" | "triangle";
}

interface GoldGildLine {
  id: number;
  points: { x: number; y: number }[];
}

export default function SadhanaCanvasSimulator() {
  const [activeMode, setActiveMode] = useState<CanvasMode>("mandala");
  const [symmetryFolds, setSymmetryFolds] = useState<number>(12);
  const [mirrors, setMirrors] = useState<MirrorPiece[]>([]);
  const [mirrorShape, setMirrorShape] = useState<"circle" | "diamond" | "triangle">("circle");
  const [goldLines, setGoldLines] = useState<GoldGildLine[]>([]);
  const [isGilding, setIsGilding] = useState<boolean>(false);
  const [sadhanaFocus, setSadhanaFocus] = useState<number>(100);
  const [gildCarat, setGildCarat] = useState<number>(24);

  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 150, y: 150 });
  const [isInside, setIsInside] = useState<boolean>(false);

  // Auto-regain "Sadhana Focus Meter" randomly to represent steady meditation breathing
  useEffect(() => {
    const interval = setInterval(() => {
      setSadhanaFocus((prev) => {
        if (prev < 100) {
          return Math.min(100, prev + 1);
        }
        return prev;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    setIsInside(true);

    if (activeMode === "gilding" && isGilding && goldLines.length > 0) {
      // Lower focus when actively drawing to simulate concentration depletion
      setSadhanaFocus((prev) => Math.max(20, prev - 0.4));
      
      const updatedLines = [...goldLines];
      const currentLine = updatedLines[updatedLines.length - 1];
      currentLine.points.push({ x, y });
      setGoldLines(updatedLines);
    }
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeMode === "lippan") {
      // Place a virtual mirror tile
      const newMirror: MirrorPiece = {
        id: Date.now(),
        x,
        y,
        size: Math.floor(Math.random() * 12) + 14, // 14px to 26px
        shape: mirrorShape
      };
      setMirrors((prev) => [...prev, newMirror]);
      setSadhanaFocus((prev) => Math.max(30, prev - 5));
    } else if (activeMode === "gilding") {
      setIsGilding(true);
      const newLine: GoldGildLine = {
        id: Date.now(),
        points: [{ x, y }]
      };
      setGoldLines((prev) => [...prev, newLine]);
    }
  };

  const handleMouseUp = () => {
    setIsGilding(false);
  };

  const handleMouseLeave = () => {
    setIsInside(false);
    setIsGilding(false);
  };

  const handleClear = () => {
    setMirrors([]);
    setGoldLines([]);
    setSadhanaFocus(100);
  };

  return (
    <div className="w-full max-w-md bg-art-coffee border-2 border-art-gold shadow-2xl relative p-4 group select-none">
      {/* Exquisite Gilded Corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-art-gold pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-art-gold pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-art-gold pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-art-gold pointer-events-none" />

      {/* Header Panel with Mode Switchers */}
      <div className="border-b border-art-gold/30 pb-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-widest text-art-gold uppercase font-bold flex items-center gap-1.5 animate-pulse">
            <Sparkles size={11} className="text-art-gold" />
            Live Crafts Interactive Simulator
          </span>
          <button 
            onClick={handleClear}
            className="p-1 px-2 border border-art-gold/20 hover:border-art-gold text-art-gold text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-colors hover:bg-white/5 cursor-pointer"
            title="Wipe canvas and return to silent state"
          >
            <Trash2 size={11} />
            Wipe
          </button>
        </div>
        
        {/* Fine Art Mode Selectors */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <button
            onClick={() => { setActiveMode("mandala"); }}
            className={`py-1.5 text-[10px] uppercase font-mono tracking-widest border transition-all duration-300 cursor-pointer ${
              activeMode === "mandala"
                ? "bg-art-gold text-art-charcoal font-bold border-art-gold"
                : "bg-transparent text-art-beige/60 border-art-gold/20 hover:text-white hover:border-art-gold/50"
            }`}
          >
            Symmetry Matrix
          </button>
          
          <button
            onClick={() => { setActiveMode("lippan"); }}
            className={`py-1.5 text-[10px] uppercase font-mono tracking-widest border transition-all duration-300 cursor-pointer ${
              activeMode === "lippan"
                ? "bg-art-gold text-art-charcoal font-bold border-art-gold"
                : "bg-transparent text-art-beige/60 border-art-gold/20 hover:text-white hover:border-art-gold/50"
            }`}
          >
            Lippan Mirror
          </button>

          <button
            onClick={() => { setActiveMode("gilding"); }}
            className={`py-1.5 text-[10px] uppercase font-mono tracking-widest border transition-all duration-300 cursor-pointer ${
              activeMode === "gilding"
                ? "bg-art-gold text-art-charcoal font-bold border-art-gold"
                : "bg-transparent text-art-beige/60 border-art-gold/20 hover:text-white hover:border-art-gold/50"
            }`}
          >
            Gold Gilding
          </button>
        </div>
      </div>

      {/* Dynamic Instruction Label */}
      <div className="py-2 px-1 text-center bg-white/5 border-b border-art-gold/10 flex items-center justify-center gap-1 text-[10px] font-sans text-art-beige/70">
        <Compass size={11} className="text-art-gold animate-spin-slow shrink-0" />
        {activeMode === "mandala" && "Hover cursor inside to dynamically fold and project golden symmetry lines."}
        {activeMode === "lippan" && "Click anywhere to plant virtual glistening mirror-clay scales."}
        {activeMode === "gilding" && "Click & drag cursor to paint glowing trails of genuine 24K gold leaf guild."}
      </div>

      {/* Mode Sub-parameters Controls */}
      <div className="py-2 border-b border-art-gold/15 flex items-center justify-between text-[11px] font-sans px-1">
        {activeMode === "mandala" && (
          <div className="flex items-center gap-2 text-art-beige/80 w-full justify-between">
            <span className="font-mono text-[10px] text-art-gold/80">Symmetry Folds: {symmetryFolds}</span>
            <input 
              type="range" 
              min="4" 
              max="24" 
              step="2"
              value={symmetryFolds}
              onChange={(e) => setSymmetryFolds(Number(e.target.value))}
              className="w-24 accent-art-gold bg-white/20 h-1 rounded cursor-pointer"
            />
          </div>
        )}

        {activeMode === "lippan" && (
          <div className="flex items-center gap-2 text-art-beige/85 w-full justify-between">
            <span className="font-mono text-[9px] text-art-gold/80">Mirror Tile shape:</span>
            <div className="flex gap-1.5">
              {(["circle", "diamond", "triangle"] as const).map((shp) => (
                <button
                  key={shp}
                  onClick={() => setMirrorShape(shp)}
                  className={`px-2 py-0.5 border text-[9px] uppercase font-mono transition-transform ${
                    mirrorShape === shp
                      ? "border-art-gold bg-art-gold/20 text-white font-bold"
                      : "border-art-gold/15 text-art-beige/50 hover:text-white hover:border-art-gold/40"
                  }`}
                >
                  {shp}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeMode === "gilding" && (
          <div className="flex items-center gap-2 text-art-beige/85 w-full justify-between">
            <span className="font-mono text-[10px] text-art-gold/80">Gold Purity: {gildCarat}K Pure Leaf</span>
            <div className="flex gap-1">
              {[24, 22, 18].map((karat) => (
                <button
                  key={karat}
                  onClick={() => setGildCarat(karat)}
                  className={`px-1.5 py-0.5 border text-[8px] font-mono transition-all ${
                    gildCarat === karat
                      ? "border-art-gold bg-art-gold/35 text-white"
                      : "border-art-gold/10 text-art-beige/40 hover:text-white"
                  }`}
                >
                  {karat}K
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Core Interactive Sandbox Canvas */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className="relative bg-art-charcoal h-72 sm:h-80 w-full overflow-hidden border border-art-gold/20 flex items-center justify-center cursor-crosshair mt-3 pattern-dark-grid"
      >
        {/* Soft atmospheric golden glow representing temple spotlight reflection */}
        {isInside && (
          <div 
            className="absolute opacity-35 pointer-events-none rounded-full"
            style={{
              left: mousePos.x - 60,
              top: mousePos.y - 60,
              width: 120,
              height: 120,
              background: "radial-gradient(circle, rgba(204,164,100,0.4) 0%, rgba(204,164,100,0) 70%)"
            }}
          />
        )}

        {/* 1. Mandala Mode Drawing */}
        {activeMode === "mandala" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Center concentric guidance rings */}
            <div className="absolute w-12 h-12 border border-art-gold/10 rounded-full" />
            <div className="absolute w-24 h-24 border border-art-gold/10 rounded-full" />
            <div className="absolute w-44 h-44 border border-art-gold/5 rounded-full" />
            <div className="absolute w-64 h-64 border border-art-gold/5 rounded-full" />
            
            {/* Symmetries projection lines */}
            {Array.from({ length: symmetryFolds }).map((_, index) => {
              const angle = (360 / symmetryFolds) * index;
              return (
                <div
                  key={index}
                  className="absolute h-full w-[0.5px] bg-art-gold/5"
                  style={{ transform: `rotate(${angle}deg)` }}
                />
              );
            })}

            {/* Symmetrical golden particles following the cursor */}
            {isInside && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                <g transform="translate(196, 160)">
                  {/* Center coordinates of hover relative to geometric center (e.g. 196x160 is center center of 392x320) */}
                  {Array.from({ length: symmetryFolds }).map((_, index) => {
                    const angleRad = (Math.PI * 2 / symmetryFolds) * index;
                    
                    // Convert relative cursor pos to radial coordinates
                    const refX = mousePos.x - 196;
                    const refY = mousePos.y - 160;
                    const radius = Math.sqrt(refX*refX + refY*refY);
                    const baseAngle = Math.atan2(refY, refX);
                    
                    // Project symmetrically around center point
                    const symX = Math.cos(baseAngle + angleRad) * radius;
                    const symY = Math.sin(baseAngle + angleRad) * radius;
                    
                    return (
                      <g key={index}>
                        <circle cx={symX} cy={symY} r="2" className="fill-art-gold shadow-md filter drop-shadow-[0_0_2px_#cca464]" />
                        <line 
                          x1={0} y1={0} 
                          x2={symX} y2={symY} 
                          className="stroke-art-gold/10 stroke-[0.5]" 
                        />
                        {/* Shimmering secondary mini points */}
                        <circle cx={symX * 0.7} cy={symY * 0.7} r="1" className="fill-art-gold/40" />
                      </g>
                    );
                  })}
                </g>
              </svg>
            )}
          </div>
        )}

        {/* 2. Lippan Mode Display */}
        {activeMode === "lippan" && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Sacred geometric clay relief draft underlay lines */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <div className="w-48 h-48 border border-white/60 rotate-45" />
              <div className="w-48 h-48 border border-white/60" />
              <div className="w-16 h-16 border-2 border-white/65 rounded-full" />
            </div>

            {/* Placed mirror tiles */}
            {mirrors.map((tile) => {
              // Interactive light angle calculation to see if cursor reflects on this tile
              const dx = mousePos.x - tile.x;
              const dy = mousePos.y - tile.y;
              const distance = Math.sqrt(dx*dx + dy*dy);
              const brightnessVal = Math.max(0.1, 1 - distance / 150); // fully bright if mouse is on it

              return (
                <div
                  key={tile.id}
                  className="absolute flex items-center justify-center transition-all bg-zinc-300 pointer-events-auto cursor-pointer group/mirror active:scale-95"
                  style={{
                    left: tile.x - tile.size/2,
                    top: tile.y - tile.size/2,
                    width: tile.size,
                    height: tile.size,
                    boxShadow: "inset 1px 1px 2px rgba(255,255,255,0.7), 2px 2px 4px rgba(0,0,0,0.6)",
                    borderRadius: tile.shape === "circle" ? "50%" : "0%",
                    transform: tile.shape === "diamond" ? "rotate(45deg)" : "none",
                    clipPath: tile.shape === "triangle" ? "polygon(50% 0%, 0% 100%, 100% 100%)" : "none",
                    border: "1px solid rgba(255,255,255,0.4)"
                  }}
                  title="Crafted Mirror Piece"
                >
                  {/* Highly polished silver glass mirror flare gradient overlay */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-150"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(200,200,200,0.5) 45%, rgba(255,255,255,0) 100%)",
                      opacity: brightnessVal,
                    }}
                  />
                  {/* Spot mini flare particle when direct mouse coordinates match */}
                  {brightnessVal > 0.8 && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping absolute" />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 3. Gold Leaf Gilding Mode Lines */}
        {activeMode === "gilding" && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Scribing draft map base outline to draw on top of */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <div className="w-56 h-56 border border-art-gold text-center pt-20">
                <span className="font-serif italic text-xs tracking-widest text-art-gold">KILN DRY RESIN MAP</span>
              </div>
            </div>

            {/* Drawn golden trails */}
            <svg className="w-full h-full absolute inset-0">
              <filter id="gold-glow">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {goldLines.map((line) => {
                if (line.points.length < 2) return null;
                const pathData = line.points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                
                return (
                  <g key={line.id}>
                    {/* Shadow layer for gold elevation depth */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke="#452a13"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Inner gold burnish lines */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke="#cca464"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#gold-glow)"
                    />
                    <path
                      d={pathData}
                      fill="none"
                      stroke="#fff3cb"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* Live Coordinate Crosshair indicator */}
        {isInside && (
          <div className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 text-[9px] font-mono text-zinc-400 border border-white/10 flex items-center gap-1.5 pointer-events-none rounded-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-art-gold animate-ping" />
            <span>X: {Math.round(mousePos.x)} Y: {Math.round(mousePos.y)}</span>
          </div>
        )}

        {/* Ambient Canvas Status Flag in corner */}
        <div className="absolute top-3 right-3 bg-black/60 px-2 py-1 text-[9px] font-mono text-art-gold border border-art-gold/20 flex items-center gap-1 pointer-events-none rounded-xs uppercase">
          <Moon size={9} className="text-art-gold" />
          <span>Active Medium: {activeMode}</span>
        </div>
      </div>

      {/* Gilded Real-Time Patrons Feedback & Sadhana Metrics Panel */}
      <div className="mt-4 bg-black/15 p-3 rounded border border-art-gold/15 flex flex-col gap-2 font-mono text-[10px] text-art-beige/80">
        
        {/* Dynamic Parameter 1: Alignment status */}
        <div className="flex justify-between items-center bg-white/5 p-1.5 rounded">
          <span className="text-zinc-400">ALIGNMENT:</span>
          {activeMode === "mandala" && (
            <span className="text-emerald-400 font-bold tracking-wider">PRĀNA SYMMETRY LOCKED</span>
          )}
          {activeMode === "lippan" && (
            <span className="text-pink-300 font-bold tracking-wider">
              {mirrors.length} MIRROR TILES EMBEDDED
            </span>
          )}
          {activeMode === "gilding" && (
            <span className="text-amber-300 font-bold tracking-wider">
              {gildCarat}K CARAT BURNISH ACTIVE
            </span>
          )}
        </div>

        {/* Dynamic Parameter 2: Patience Level / State Meter */}
        <div className="flex justify-between items-center bg-white/5 p-1.5 rounded">
          <span className="text-zinc-400">SADHANĀ BREATH FOCUS:</span>
          <div className="flex items-center gap-2">
            <div className="w-20 bg-white/10 h-2 rounded overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  sadhanaFocus > 70 ? "bg-emerald-400" : sadhanaFocus > 45 ? "bg-amber-400" : "bg-rose-400"
                }`}
                style={{ width: `${sadhanaFocus}%` }}
              />
            </div>
            <span className={`${
              sadhanaFocus > 70 ? "text-emerald-400" : sadhanaFocus > 45 ? "text-amber-400" : "text-rose-400"
            } font-bold`}>{Math.round(sadhanaFocus)}%</span>
          </div>
        </div>

        {/* Small motivational quote */}
        <p className="font-serif italic text-white/50 text-[10px] text-center pt-1 leading-normal">
          "One grain of devotion matches forty hours of manual silence."
        </p>

      </div>
    </div>
  );
}
