import { useLayoutEffect, useRef, useState } from "react";
import laptopFrame from "@/assets/laptop-front.webp";
import iphoneFrame from "@/assets/iphone-front.webp";
import iphoneScreenMask from "@/assets/iphone-screen-mask.png";

export function LaptopMockup({
  image,
  alt,
  compact = false,
}: {
  image: string;
  alt: string;
  compact?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    if (!host.current) return;
    const update = () => setScale((host.current?.clientWidth ?? 0) / 1000);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={host}
      className="relative mx-auto w-full"
      style={{
        aspectRatio: "3539 / 2650",
        maxWidth: compact
          ? "100%"
          : // Keep the spotlight laptop inside short 16:9 laptop viewports as well as tall monitors.
            "min(100%, 59rem, calc(64svh * 3539 / 2650))",
      }}
    >
      {/* The frame and screen share the PSD's coordinate space, so they resize together. */}
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: 1000, height: 748.7991, transform: `scale(${scale})` }}
      >
        <img
          src={laptopFrame}
          alt=""
          aria-hidden="true"
          width={1800}
          height={1348}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full"
        />
        <img
          src={image}
          alt={alt}
          width={1366}
          height={853}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute left-0 top-0 max-w-none origin-top-left rounded-[22px] bg-[#090a08] object-fill"
          style={{
            width: 1366,
            height: 853,
            // Perspective mapped from the supplied MacBook mockup.
            transform:
              "matrix3d(0.453104212645,-0.031573845605,0,-0.000033815797,-0.016111232722,0.582224262872,0,-0.000006694937,0,0,1,0,323.033544183422,52.864041174779,0,1)",
          }}
        />
      </div>
    </div>
  );
}

export function PhoneMockup({
  image,
  alt,
  compact = false,
}: {
  image: string;
  alt: string;
  compact?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const update = () => setScale((host.current?.clientWidth ?? 0) / 871);
    update();
    const observer = new ResizeObserver(update);
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex w-full items-start justify-center py-2">
      <div
        ref={host}
        className="relative shrink-0"
        style={{
          aspectRatio: "871 / 2214",
          width: compact
            ? "clamp(132px, 32%, 152px)"
            : // Match the spotlight laptop's viewport-height cap so the flipped phone fits on short screens.
              "max(150px, min(clamp(200px, 27.5vw, 240px), calc(64svh * 871 / 2214)))",
        }}
      >
        {/* Lay out at display size: a full-size 871x2214 layer exceeds the 4096px
            texture limit of many mobile GPUs at 2x density and gets cut off. */}
        <img
          src={iphoneFrame}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full"
        />
        {/* The PSD mask preserves the curved screen edge and camera cutout. */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url(${iphoneScreenMask})`,
            maskMode: "luminance",
            maskSize: "100% 100%",
            maskRepeat: "no-repeat",
          }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left bg-[#090a08]"
            style={{
              width: 390,
              height: 844,
              // Screen corners mapped from the supplied iPhone mockup.
              transform: `scale(${scale}) matrix3d(1.933006208649,-0.192394089916,0,0.000045129484,0,2.460697148345,0,0,0,0,1,0,106,114.591750634125,0,1)`,
            }}
          >
            <img
              src={image}
              alt={alt}
              width={780}
              height={1540}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute left-0 top-[60px] h-[770px] w-[390px] object-contain"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
