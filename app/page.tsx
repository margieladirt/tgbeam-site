"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { useLocale } from "@/app/context/LocaleContext";

type Single = {
  title: string;
  slug: string;
  staticImage: string;
  hoverGif?: string | null;
  hasVideo: boolean;
  videoUrl?: string | null;
  songUrl?: string | null;
};

const singles: Single[] = [
  {
    title: "Harajuku Darling",
    slug: "harajuku-darling",
    staticImage: "/images/singles/harajuku-darling.jpg",
    hoverGif: null,
    hasVideo: false,
    songUrl: "https://ffm.to/harajuku-darling",
  },
  {
    title: "Night Shift",
    slug: "night-shift",
    staticImage: "/images/singles/night-shift.jpg",
    hoverGif: null,
    hasVideo: true,
    songUrl: "https://ffm.to/night_shift",
    videoUrl: "https://www.youtube.com/watch?v=Gmk4S0sTHF8",
  },
  {
    title: "Arteries",
    slug: "arteries",
    staticImage: "/images/singles/arteries.jpg",
    hoverGif: null,
    hasVideo: true,
    songUrl: "https://ffm.to/arteries222",
    videoUrl: "https://www.youtube.com/watch?v=dlP14j0abUg",
  },
  {
    title: "Yabai Type Shit",
    slug: "yabai-type-shit",
    staticImage: "/images/singles/yabai-type-shit.jpg",
    hoverGif: null, // no hover GIF for this one
    hasVideo: false,
    songUrl: "https://ffm.to/yabaitg"
  },
  {
    title: "Like A Rockstar",
    slug: "like-a-rockstar",
    staticImage: "/images/singles/like-a-rockstar.jpg",
    hoverGif: "/images/singles/gifs/like-a-rockstarr.gif",
    hasVideo: true,
    songUrl: "https://ffm.to/rockstaraf",
    videoUrl: "https://youtu.be/-KZqpMFp1Zw?si=UtYi_dYhwS9q09O-"
  },
  {
    title: "Welcome To New York",
    slug: "welcome-to-new-york",
    staticImage: "/images/singles/welcome-to-new-york.png",
    hoverGif: "/images/singles/gifs/welcome-to-new-york.gif",
    hasVideo: true,
    songUrl: "https://fanlink.tv/welcome2newyork",
    videoUrl: "https://www.youtube.com/watch?v=L8NroMStLwQ&list=RDL8NroMStLwQ&start_radio=1&pp=ygUad2VsY29tZSB0byBuZXcgeW9yayB0Z2JlYW2gBwE%3D"
  },
  {
    title: "My Angel",
    slug: "my-angel",
    staticImage: "/images/singles/my-angel.jpg",
    hoverGif: "/images/singles/gifs/my-angell.gif",
    hasVideo: true,
    songUrl: "https://fanlink.tv/my_angel",
    videoUrl: "https://www.youtube.com/watch?v=tvkE32AlJyg"
  },
  {
    title: "Gorgeous",
    slug: "gorgeous",
    staticImage: "/images/singles/gorgeous.jpg",
    hoverGif: "/images/singles/gifs/gorgeous.gif",
    hasVideo: true,
    songUrl: "https://fanlink.tv/gorgeous444",
    videoUrl: "https://youtube.com/shorts/l3aua-YOM1g?si=oBU5aID_z1g4uOMr"
  },
  {
    title: "Bitchiest",
    slug: "bitchiest",
    staticImage: "/images/singles/bitchiest.jpg",
    hoverGif: "/images/singles/gifs/bitchiest.gif",
    hasVideo: true,
    songUrl: "https://fanlink.tv/bitchiest",
    videoUrl: "https://www.youtube.com/watch?v=u79ORcairAc"
  },
];

function SingleCard({ single }: { single: Single }) {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLocale();

  const imageSrc =
    isHovered && single.hoverGif
      ? single.hoverGif
      : single.staticImage;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto border border-zinc-200 rounded-xl p-6 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={single.staticImage}
          alt={single.title}
          fill
          sizes="100vw"
          className="object-cover blur-md scale-105 opacity-60"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-4">
        <Image
          src={imageSrc}
          alt={single.title}
          width={260}
          height={260}
          className="rounded-lg object-cover"
        />
        <h3 className="mt-2 text-base md:text-lg font-semibold text-center text-zinc-900">
          {single.title}
        </h3>

        <div className="w-full space-y-2">
          {single.hasVideo && (
            <a
              href={single.videoUrl || "#"}
              className="block w-full text-xs tracking-wide uppercase border border-zinc-900 bg-zinc-900 text-white py-2 rounded-full text-center hover:bg-zinc-800 transition"
            >
              {t("watchVideo")}
            </a>
          )}
          <a
            href={single.songUrl || "#"}
            className="block w-full text-xs tracking-wide uppercase border border-zinc-300 bg-white text-zinc-700 py-2 rounded-full text-center hover:border-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 transition"
          >
            {t("listenNow")}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { t } = useLocale();
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  // Start muted so autoplay is always allowed and no audio can overlap on load.
  // The user taps the video (or the button) to unmute.
  const [isMuted, setIsMuted] = useState(true);
  // Mirrors `isMuted` so the play/loop handlers can read the latest value
  // without re-subscribing, and so they never re-mute after the user unmutes.
  const isMutedRef = useRef(true);
  const [isMobile, setIsMobile] = useState(false);
  const [currentSingleIndex, setCurrentSingleIndex] = useState(0);
  const [isSinglesHovered, setIsSinglesHovered] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const tryPlay = () => {
      // Respect the user's current mute choice (this handler also fires on loop
      // restarts via canplay/loadeddata, so never force mute back on).
      video.muted = isMutedRef.current;
      video.play().catch(() => {
        // ignore autoplay errors
      });
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    // Loop manually instead of using the native `loop` attribute. Some
    // browsers (notably WebKit/Safari) drop the audio track when a video
    // loops natively, which is why unmuting again was needed to hear sound.
    // Seeking back to the start and replaying keeps the audio track alive.
    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch(() => {
        // ignore autoplay errors
      });
    };

    video.addEventListener("ended", handleEnded);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        // Resume playback without forcing mute so the user's mute
        // preference is preserved when returning to the tab.
        video.play().catch(() => {
          // ignore autoplay errors
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("ended", handleEnded);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      // Stop this element before it's detached. When `isMobile` flips, React
      // swaps in a different <video> (via the key); a detached but un-paused
      // video keeps playing its audio in some browsers (iOS Safari), which
      // causes two audio tracks to overlap.
      video.pause();
    };
  }, [isMobile]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const gifsToPreload: string[] = [];

    // Preload hover GIFs from singles
    singles.forEach((single) => {
      if (single.hoverGif) {
        gifsToPreload.push(single.hoverGif);
      }
    });

    // If there are any other GIF paths you use on the homepage,
    // you can push them into gifsToPreload here as well.

    gifsToPreload.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
    });
  }, []);

  const toggleMute = () => {
    if (heroVideoRef.current) {
      const nextMuted = !isMuted;
      heroVideoRef.current.muted = nextMuted;
      isMutedRef.current = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  useEffect(() => {
    if (isSinglesHovered || singles.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSingleIndex((prev) =>
        prev + 1 >= singles.length ? 0 : prev + 1
      );
    }, 2000); // 2 seconds

    return () => clearInterval(interval);
  }, [isSinglesHovered, singles.length]);

  const currentSingle = singles[currentSingleIndex];

  return (
    <>
      <section className="hero-container">
        <video
          ref={heroVideoRef}
          key={isMobile ? "mobile" : "desktop"}
          className="hero-video cursor-pointer"
          onClick={toggleMute}
          autoPlay
          muted={isMuted}
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          aria-label={isMuted ? "Tap to unmute video" : "Tap to mute video"}
        >
          <source
            src={
              isMobile
                ? "/videos/hero-night-shift-mobile.mp4"
                : "/videos/hero-night-shift-pc.mp4"
            }
            type="video/mp4"
          />
        </video>

        {/* Gradient Overlay */}
        {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/80 z-10" /> */}

        {/* Video Controls */}
        <div className="absolute bottom-6 right-6 z-30 flex items-center gap-3">
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleMute}
            className="p-3 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 hover:bg-black/80 transition-all hover:scale-110"
            aria-label={isMuted ? t("unmuteVideo") : t("muteVideo")}
          >
            {isMuted ? (
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
            )}
          </button>
        </div>
      </section>

      <section className="relative border-t border-zinc-200 bg-white overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 space-y-8">
          <header className="space-y-2 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900">
              {t("latestSingles")}
            </h2>
            <p className="mt-1 text-sm font-extralight text-zinc-600">
              {t("latestSinglesSub")}
            </p>
          </header>

          <div
            className="overflow-hidden"
            onMouseEnter={() => setIsSinglesHovered(true)}
            onMouseLeave={() => setIsSinglesHovered(false)}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentSingleIndex * 100}%)`,
              }}
            >
              {singles.map((single) => (
                <div key={single.slug} className="min-w-full flex justify-center">
                  <SingleCard single={single} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setCurrentSingleIndex((prev) =>
                  prev - 1 < 0 ? singles.length - 1 : prev - 1
                )
              }
              className="px-4 py-2 text-xs uppercase tracking-wide border border-zinc-700 rounded-full hover:border-black transition"
            >
              {t("prev")}
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentSingleIndex((prev) =>
                  prev + 1 >= singles.length ? 0 : prev + 1
                )
              }
              className="px-4 py-2 text-xs uppercase tracking-wide border border-zinc-700 rounded-full hover:border-black transition"
            >
              {t("next")}
            </button>
          </div>
        </div>
      </section>
      
    </>
  );
}
