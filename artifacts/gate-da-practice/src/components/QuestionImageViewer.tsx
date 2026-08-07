import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  Move,
  Scan,
  Sparkles
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuestionImageViewerProps {
  imageUrl: string;
  altText: string;
  questionNumber: number;
  sourcePage: number;
  year: number;
}

export function QuestionImageViewer({
  imageUrl,
  altText,
  questionNumber,
  sourcePage,
  year,
}: QuestionImageViewerProps) {
  // 'width' = fit full container width (makes A4 page text large & clear)
  // 'contain' = fit within screen height
  // 'custom' = manual zoom percentage scale (100% to 300%)
  const [fitMode, setFitMode] = useState<'width' | 'contain' | 'custom'>('width');
  const [zoomScale, setZoomScale] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Fullscreen pan/drag states
  const [fullscreenZoom, setFullscreenZoom] = useState<number>(150);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Reset zoom & pan when question changes
  useEffect(() => {
    setPosition({ x: 0, y: 0 });
  }, [imageUrl]);

  const handleZoomIn = () => {
    setFitMode('custom');
    setZoomScale((prev) => Math.min(300, prev + 25));
  };

  const handleZoomOut = () => {
    setFitMode('custom');
    setZoomScale((prev) => Math.max(75, prev - 25));
  };

  const handleResetZoom = () => {
    setFitMode('width');
    setZoomScale(100);
  };

  // Fullscreen dragging handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (fullscreenZoom <= 100) return;
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Wheel zoom in fullscreen
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || isFullscreen) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -15 : 15;
      setFullscreenZoom((prev) => Math.min(400, Math.max(100, prev + delta)));
    }
  };

  return (
    <div className="w-full space-y-2">
      {/* Zoom Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-muted/60 dark:bg-slate-900/60 p-2 rounded-lg border border-border backdrop-blur-sm shadow-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge variant="outline" className="bg-background text-xs font-mono font-medium px-2 py-0.5 border-primary/20">
            Page {sourcePage}
          </Badge>
          
          <div className="h-4 w-[1px] bg-border mx-1 hidden sm:block" />

          {/* Quick Fit Mode Toggle */}
          <div className="flex items-center bg-background rounded-md border border-border p-0.5 text-xs">
            <button
              type="button"
              onClick={() => { setFitMode('width'); setZoomScale(100); }}
              className={`px-2 py-1 rounded-xs font-medium transition-all ${
                fitMode === 'width' 
                  ? 'bg-primary text-primary-foreground shadow-xs' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Fit to Container Width (Recommended for readability)"
            >
              Fit Width (Large)
            </button>
            <button
              type="button"
              onClick={() => { setFitMode('contain'); setZoomScale(100); }}
              className={`px-2 py-1 rounded-xs font-medium transition-all ${
                fitMode === 'contain' 
                  ? 'bg-primary text-primary-foreground shadow-xs' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Fit entire page in view"
            >
              Fit Screen
            </button>
          </div>
        </div>

        {/* Manual Zoom Controls & Fullscreen */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={handleZoomOut}
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>

          <span className="text-xs font-mono font-semibold w-12 text-center select-none">
            {fitMode === 'width' ? 'Width' : fitMode === 'contain' ? 'Page' : `${zoomScale}%`}
          </span>

          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={handleZoomIn}
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
            onClick={handleResetZoom}
            title="Reset Zoom"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>

          <div className="h-4 w-[1px] bg-border mx-1" />

          <Button
            variant="default"
            size="sm"
            className="h-7 px-2.5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-medium gap-1 shadow-xs"
            onClick={() => setIsFullscreen(true)}
            title="Open in Fullscreen / Lightbox View"
            data-testid="btn-fullscreen-image"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Fullscreen Zoom</span>
          </Button>
        </div>
      </div>

      {/* Main Image Container */}
      <div 
        className="rounded-lg md:rounded-xl border border-border bg-card p-2 md:p-3 shadow-sm overflow-auto max-h-[75vh] relative group cursor-zoom-in"
        onClick={() => setIsFullscreen(true)}
        title="Click to view high-resolution zoomed modal"
      >
        {/* Subtle click-to-expand badge hint */}
        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 text-white text-xs px-2 py-1 rounded-md pointer-events-none flex items-center gap-1 shadow-md">
          <Scan className="w-3.5 h-3.5" /> Click to enlarge & drag
        </div>

        <div className="flex justify-center items-start min-w-full">
          <img
            src={imageUrl}
            alt={altText}
            style={
              fitMode === 'custom'
                ? { width: `${zoomScale}%`, maxWidth: 'none', height: 'auto' }
                : fitMode === 'width'
                ? { width: '100%', height: 'auto' }
                : { width: 'auto', maxHeight: '65vh', objectFit: 'contain' }
            }
            className="mx-auto transition-all duration-200 block rounded"
            data-testid={`img-question-page-${questionNumber}`}
          />
        </div>
      </div>

      {/* Lightbox / Fullscreen Modal Dialog */}
      <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[92vh] max-h-[92vh] p-0 gap-0 bg-slate-950 text-white border-slate-800 overflow-hidden flex flex-col">
          {/* Modal Header */}
          <DialogHeader className="p-3 bg-slate-900 border-b border-slate-800 flex flex-row items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <DialogTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                {year >= 2027 ? 'GATE DA Mock Test 1' : `GATE ${year}`} - Q.{questionNumber} (Page {sourcePage})
              </DialogTitle>
              <Badge variant="outline" className="text-slate-400 border-slate-700 text-xs">
                Zoom & Pan Mode
              </Badge>
            </div>

            {/* Modal Controls */}
            <div className="flex items-center gap-2 mr-8">
              <div className="flex items-center bg-slate-800 rounded-md p-1 border border-slate-700 text-xs gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 text-slate-300 hover:text-white hover:bg-slate-700"
                  onClick={() => setFullscreenZoom((z) => Math.max(75, z - 25))}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                
                <span className="font-mono text-xs w-12 text-center text-slate-200 font-bold">
                  {fullscreenZoom}%
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 text-slate-300 hover:text-white hover:bg-slate-700"
                  onClick={() => setFullscreenZoom((z) => Math.min(400, z + 25))}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs text-slate-400 hover:text-white hover:bg-slate-700"
                  onClick={() => { setFullscreenZoom(150); setPosition({ x: 0, y: 0 }); }}
                >
                  Reset
                </Button>
              </div>

              <div className="text-xs text-slate-400 hidden md:flex items-center gap-1 bg-slate-800/60 px-2.5 py-1 rounded border border-slate-700/50">
                <Move className="w-3.5 h-3.5 text-indigo-400" /> Click & drag to pan | Scroll to zoom
              </div>
            </div>
          </DialogHeader>

          {/* Canvas area for zoomed image */}
          <div 
            className="flex-1 overflow-hidden relative bg-black/90 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onWheel={handleWheel}
          >
            <div
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${fullscreenZoom / 100})`,
                transition: isDragging ? 'none' : 'transform 0.15s ease-out',
                transformOrigin: 'center center',
              }}
              className="max-w-none max-h-none flex items-center justify-center p-8"
            >
              <img
                src={imageUrl}
                alt={altText}
                className="max-w-none shadow-2xl rounded border border-slate-800"
                style={{ width: '800px', height: 'auto' }}
                draggable={false}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
