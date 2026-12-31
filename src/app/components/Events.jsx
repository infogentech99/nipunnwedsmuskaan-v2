"use client";

import { useEffect, useRef, useState } from "react";

function Reveal({ from = "bottom", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = from === "top" ? "-translate-y-full" : "translate-y-full";

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-4000 ease-out motion-reduce:transition-none ${
          show ? "translate-y-0 opacity-100" : `${hidden} opacity-0`
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <>
      <div className="px-6 mt-20">
        <p className="text-[12px] md:text-2xl text-[#B35800] eb-garamond uppercase tracking-[4px] font-semibold text-center">
          The Celebrations Unfold
        </p>
        <h2 className="text-[#B35800] font-['Great_Vibes'] text-center md:text-4xl text-[32px] lg:text-[60px] leading-tight mt-2 ">
          Sacred Ceremonies
        </h2>

        {/* Ring Ceremony */}
        {/* <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/bhajan_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 mb-12 mt-14">
              <p className="  text-[40px] md:text-5xl lg:text-[50px] text-[#B35800] font-['Great_Vibes'] text-center ">
                Ring Ceremony
              </p>

              <div className="flex flex-col items-center justify-center mt-2">
                <div className="flex items-center justify-center gap-3 md:gap-5 ">
                  <span className="eb-garamond text-2xl md:text-4xl tracking-[0.15em] text-[#8D6B2D] text-[15px] md:text-[30px] lg:text-[40px]">
                    FEB
                  </span>

                  <div className="h-5 md:h-14 w-px bg-[#8D6B2D]" />

                  <div className="flex items-start gap-1">
                    <span className="eb-garamond italic text-6xl md:text-8xl  leading-none text-[#A26700] text-[25px] md:text-[30px] lg:text-[40px]">
                      9
                    </span>
                    <span className="eb-garamond text-base md:text-xl  text-[#A26700] text-[15px]">
                      TH
                    </span>
                  </div>

                  <div className="h-5 md:h-14 w-[1px] bg-[#8D6B2D]" />

                  <span className="eb-garamond text-2xl md:text-4xl tracking-wide text-[#8D6B2D] text-[15px]">
                    2027
                  </span>
                </div>

                <p className="font-['Cormorant_Upright']  md:text-2xl tracking-[0.08em] text-[#8D6B2D] mt-2 text-[15px] md:text-[20px] lg:text-[25px]">
                  TUESDAY, <span className="eb-garamond">7:00</span> PM
                </p>
              </div>

              <p className="text-[#8D6B2D] font-['Cormorant_Upright']  text-[18px] md:text-base lg:text-[25px] py-1">
                Pool Side
              </p>
              
              <div className="flex flex-col items-center justify-center">
                
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/bhajan_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div> */}

        {/* Haldi & Mehendi */}
        {/* <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/haldi_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/haldi_top.png"
                alt="Wedding Logo"
                className="w-1/3"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 md:mt-0 -mt-6 mb-14">
              <p className="text-[40px] md:text-5xl lg:text-[50px] text-[#B35800] font-['Great_Vibes'] text-center">
                Haldi
              </p>

              <div className="flex flex-col items-center justify-center mt-2">
                <div className="flex items-center justify-center gap-3 md:gap-5">
                  <span className="eb-garamond text-2xl md:text-4xl tracking-[0.15em] text-[#8D6B2D] text-[15px] md:text-[30px] lg:text-[40px]">
                    FEB
                  </span>

                  <div className="h-5 md:h-14 w-[1px] bg-[#8D6B2D]" />

                  <div className="flex items-start gap-1">
                    <span className="eb-garamond italic text-6xl md:text-8xl  leading-none text-[#A26700] text-[25px] md:text-[30px] lg:text-[40px]">
                      10
                    </span>
                    <span className="eb-garamond text-base md:text-xl  text-[#A26700] text-[15px]">
                      TH
                    </span>
                  </div>

                  <div className="h-5 md:h-14 w-[1px] bg-[#8D6B2D]" />

                  <span className="eb-garamond text-2xl md:text-4xl tracking-wide text-[#8D6B2D] text-[15px]">
                    2027
                  </span>
                </div>

                <p className="font-['Cormorant_Upright']  md:text-2xl tracking-[0.08em] text-[#8D6B2D] mt-2 text-[15px] md:text-[20px] lg:text-[25px]">
                  WEDNESDAY, <span className="eb-garamond">12:00</span>  NOON
                </p>
              </div>

              <p className="text-[#8D6B2D] font-['Cormorant_Upright']  text-[18px] md:text-base lg:text-[25px] py-1">
                Pool Side
              </p>
              
              <div className="flex flex-col items-center justify-center">
                
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/haldi_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div> */}

        {/* Wedding */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/wedding_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/wedding_top.png"
                alt="Wedding Logo"
                className="w-1/3"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 md:mt-0 -mt-6 mb-14">
              <p className="text-[40px] md:text-5xl lg:text-[50px] text-[#FFE9C3] font-['Great_Vibes'] text-center">
                Wedding
              </p>

              <div className="flex flex-col items-center justify-center mt-2">
                <div className="flex items-center justify-center gap-3 md:gap-5">
                  <span className="eb-garamond text-2xl md:text-4xl tracking-[0.15em] text-white text-[15px] md:text-[30px] lg:text-[40px]">
                    FEB
                  </span>

                  <div className="h-5 md:h-14 w-[1px] bg-[#FFFFFF]" />

                  <div className="flex items-start gap-1">
                    <span className="eb-garamond italic text-6xl md:text-8xl  leading-none text-[#FFE9C3] text-[25px] md:text-[30px] lg:text-[40px]">
                      10
                    </span>
                    <span className="eb-garamond text-base md:text-xl  text-[#FFE9C3] text-[15px]">
                      TH
                    </span>
                  </div>

                  <div className="h-5 md:h-14 w-[1px] bg-[#FFFFFF]" />

                  <span className="eb-garamond text-2xl md:text-4xl tracking-wide text-white text-[15px]">
                    2027
                  </span>
                </div>

                <p className="font-['Cormorant_Upright']  md:text-2xl tracking-[0.08em] text-white mt-2 text-[15px] md:text-[20px] lg:text-[25px]">
                  WEDNESDAY, <span className="eb-garamond">8:00</span> PM
                </p>
              </div>

              <p className="text-white font-['Cormorant_Upright']  text-[18px] md:text-base lg:text-[25px] py-1">
                Utsav Hall
              </p>
              
              <div className="flex flex-col items-center justify-center">
                
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/wedding_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Vidai Ceremony */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/vidai_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 -mb-55 mt-10 ml-15">
              <p className="  text-[40px] md:text-5xl lg:text-[50px] text-[#B35800] font-['Great_Vibes'] text-center">
                Vidai
              </p>

              <div className="flex flex-col items-center justify-center mt-2">
                <div className="flex items-center justify-center gap-3 md:gap-5">
                  <span className="eb-garamond text-2xl md:text-4xl tracking-[0.15em] text-[#8D6B2D] text-[15px] md:text-[30px] lg:text-[40px]">
                    FEB
                  </span>

                  <div className="h-5 md:h-14 w-[1px] bg-[#8D6B2D]" />

                  <div className="flex items-start gap-1">
                    <span className="eb-garamond italic text-6xl md:text-8xl  leading-none text-[#A26700] text-[25px] md:text-[30px] lg:text-[40px]">
                      11
                    </span>
                    <span className="eb-garamond text-base md:text-xl  text-[#A26700] text-[15px]">
                      TH
                    </span>
                  </div>

                  <div className="h-5 md:h-14 w-[1px] bg-[#8D6B2D]" />

                  <span className="eb-garamond text-2xl md:text-4xl tracking-wide text-[#8D6B2D] text-[15px]">
                    2027
                  </span>
                </div>

                {/* <p className="eb-garamond md:text-2xl tracking-[0.08em] text-[#8D6B2D] mt-2 text-[15px] md:text-[20px] lg:text-[25px]">
                  THURSDAY, 4:00 AM
                </p> */}
              </div>

              <p className="text-[#8D6B2D] font-['Cormorant_Upright']   text-[18px] md:text-base lg:text-[25px] py-1">
                Taron Ki Chaanv Mein
              </p>
              {/* <p className="text-[#A26700] font-['Cormorant_Upright']   text-[16px] md:text-base lg:text-[25px] text-center font-semibold">
                UDMAN HOTELS & RESORTS
              </p> */}
              {/* <p className="text-[#8D6B2D] eb-garamond  text-[15px] md:text-base lg:text-[25px] py-1 text-center">
                FNP Estates, Ashram Marg, Sultanpur Mandi Road, Gadaipur,
                Chhatarpur Farms, DLF Farms, New Delhi, Delhi 110030
              </p> */}
              <div className="flex flex-col items-center justify-center">
                {/* <a
                  href="https://maps.app.goo.gl/ZLYkKxpi92yjUbvj6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond  tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a> */}
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/vidai_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px] mt-14"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
