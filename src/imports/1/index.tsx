import svgPaths from "./svg-z53yaeiaau";
import imgLogoAstromatica11 from "./90a894a5e41f4aefd25c5fa8c4d5b251c87a91ba.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Livvic:Black',sans-serif] leading-[normal] not-italic relative shrink-0 text-[70.155px] text-white whitespace-nowrap">Começar!</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#7447a4] content-stretch flex items-start left-[calc(50%+0.15px)] p-[70.155px] rounded-[70.155px] top-[1097px]">
      <Frame />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-gradient-to-r from-[#24205b] relative size-full to-[#030207]" data-name="1">
      <div className="-translate-y-1/2 absolute flex h-[2302px] items-center justify-center left-[-31.81%] right-[47.59%] top-1/2" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full">
            <div className="absolute inset-[49.87%_-0.11%_-0.13%_-0.11%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2307 982">
                <path d={svgPaths.p2b6f1800} id="Ellipse 301" stroke="var(--stroke-0, white)" strokeDasharray="10 10" strokeWidth="5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[824px] left-[613px] top-[186px] w-[1094px]" data-name="Logo astromatica (1) 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoAstromatica11} />
      </div>
      <Frame1 />
    </div>
  );
}