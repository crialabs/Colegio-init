'use client'

import { useState } from 'react'
import { Play, Maximize, Volume2, Settings } from 'lucide-react'
import { Button } from '@kit/ui/button'
import { Slider } from '@kit/ui/slider'

interface VideoPlayerProps {
  videoUrl: string
  titulo: string
  onComplete?: () => void
}

export function VideoPlayer({ videoUrl, titulo, onComplete }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState([100])
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <div className={`bg-black rounded-lg overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Video Container */}
      <div className="relative w-full bg-black" style={{ aspectRatio: '16/9' }}>
        <iframe
          width="100%"
          height="100%"
          src={videoUrl}
          title={titulo}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />

        {/* Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 space-y-2">
          {/* Progress Bar */}
          <div className="flex items-center gap-2">
            <Slider
              value={[progress]}
              onValueChange={(val) => setProgress(val[0])}
              max={100}
              className="flex-1"
            />
            <span className="text-xs text-white min-w-12">{progress}%</span>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                <Play className="size-4" />
              </Button>

              <div className="flex items-center gap-2">
                <Volume2 className="size-4 text-white" />
                <Slider
                  value={[volume ?? 100]}
                  onValueChange={(val) => setVolume(val[0])}
                  max={100}
                  className="w-24"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                <Settings className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                <Maximize className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-background p-4">
        <h3 className="font-semibold">{titulo}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {progress === 100 ? '✓ Concluída' : `${progress}% assistido`}
        </p>
      </div>
    </div>
  )
}
