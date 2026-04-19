import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FrameScroll = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentText, setCurrentText] = useState(0);

  const totalFrames = 240;
  const imagesRef = useRef([]);
  const frameIndexProxy = useRef({ frame: 1 });

  // 🟡 TEXT CONTENT
  const texts = [
    {
      title: <>Enjoy Every <span className="text-yellow-400">Beat</span></>,
      sub: "Feel sound like never before",
    },
    {
      title: <>Pure Sound. <span className="text-yellow-400">No Limits.</span></>,
      sub: "",
    },
    {
      title: <>Feel The <span className="text-yellow-400">Bass</span></>,
      sub: "Inside You",
    },
    {
      title: <>Silence The World</>,
      sub: "Hear Yourself",
    },
    {
      title: <>Designed For <span className="text-yellow-400">Perfection</span></>,
      sub: "",
    },
    {
      title: <>Power That <span className="text-yellow-400">Lasts</span></>,
      sub: "All Day",
    },
    {
      title: <>Step Into The Future</>,
      sub: "of Sound",
    },
  ];

  // 🔥 Preload Images
  useEffect(() => {
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNumber = String(i).padStart(3, '0');
      img.src = `/assets/image-1/ezgif-frame-${frameNumber}.jpg`;

      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / totalFrames) * 100));
        if (loadedCount === totalFrames) setIsLoaded(true);
      };

      imagesRef.current[i] = img;
    }
  }, []);

  // 🎬 GSAP + Canvas + TEXT SYNC
  useEffect(() => {
    if (!isLoaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const render = () => {
      const idx = Math.floor(frameIndexProxy.current.frame);
      const img = imagesRef.current[idx];

      if (img && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let w, h, x, y;

        if (canvasRatio > imgRatio) {
          w = canvas.width;
          h = canvas.width / imgRatio;
          x = 0;
          y = (canvas.height - h) / 2;
        } else {
          w = canvas.height * imgRatio;
          h = canvas.height;
          x = (canvas.width - w) / 2;
          y = 0;
        }

        ctx.drawImage(img, x, y, w, h);
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener('resize', resize);
    resize();

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=100%',
      pin: true,
      scrub: 1.5,
      onUpdate: (self) => {
        // 🎞 Frame update
        frameIndexProxy.current.frame =
          1 + (totalFrames - 1) * self.progress;

        render();

        // 🟡 TEXT CHANGE LOGIC
        const segment = Math.floor(self.progress * texts.length);
        setCurrentText(Math.min(segment, texts.length - 1));
      },
    });

    // ✨ Canvas animation
    gsap.to(canvas, {
      scale: 1.1,
      rotation: 2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%',
        scrub: 2,
      },
    });

    gsap.fromTo(
      canvas,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    return () => {
      window.removeEventListener('resize', resize);
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [isLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      {/* 🔄 LOADING */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <div className="h-1 w-64 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-white"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <p className="text-zinc-400 mt-4">
            Loading {loadingProgress}%
          </p>
        </div>
      )}

      {/* 🟡 TEXT OVERLAY */}
      <div className="absolute inset-0 z-10 flex items-center px-10 md:px-20 pointer-events-none">
        <div
          key={currentText}
          className="max-w-xl text-left animate-fadeUp"
        >
          <h1 className="text-4xl md:text-7xl font-bold text-white leading-tight">
            {texts[currentText].title}
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            {texts[currentText].sub}
          </p>
        </div>
      </div>

      {/* 🎥 CANVAS */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />

      {/* ✨ ANIMATION STYLE */}
      <style>
        {`
        .animate-fadeUp {
          animation: fadeUp 0.8s ease forwards;
        }

        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(40px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}
      </style>
    </section>
  );
};

export default FrameScroll;