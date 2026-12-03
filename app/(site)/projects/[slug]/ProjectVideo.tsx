"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { VideoManager } from "@/components/ui/VideoManager";
import { commun } from "@/content/texts";

/*
 * Vidéo dans une page projet avec les contrôles du site (VideoManager, comme le showreel) :
 * cadre aux coins corner/xs et aux proportions de la vidéo ; en plein écran, la vidéo tient dans l'écran.
 * Mobile (demande de l'utilisateur) : avant la lecture, voile faded/black/20 et bouton Play au centre comme le showreel
 * (iconButton primary black PlayFill) ; les contrôles n'apparaissent qu'une fois la vidéo lancée. Tablette et desktop :
 * contrôles d'emblée, sans voile.
 */
export function ProjectVideo({ src, title, ratio, className = "" }: { src: string; title: string; ratio: string; className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setStarted(true);
    video.addEventListener("play", onPlay);
    return () => video.removeEventListener("play", onPlay);
  }, []);
  return (
    <div
      ref={frameRef}
      style={{ "--video-ratio": ratio } as CSSProperties}
      className={`relative w-full overflow-hidden rounded-xs bg-background-neutral-black [&:fullscreen]:rounded-none [&:fullscreen>video]:aspect-auto [&:fullscreen>video]:h-full ${className}`}
    >
      <video ref={videoRef} src={src} title={title} playsInline preload="metadata" className="block aspect-(--video-ratio) w-full object-contain" />
      {!started && (
        <div className="absolute inset-0 flex items-center justify-center bg-faded-black-20 project-desktop:hidden">
          <IconButton
            icon="PlayFill"
            label={commun.video_lecture}
            cursorLabel={commun.curseur_video_lecture}
            variant="primary"
            color="black"
            onClick={() => void videoRef.current?.play()}
          />
        </div>
      )}
      <VideoManager
        videoRef={videoRef}
        fullscreenRef={frameRef}
        className={`absolute! inset-x-0 bottom-0 ${started ? "" : "not-tablet:hidden!"}`}
      />
    </div>
  );
}
