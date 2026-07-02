import svgPaths from "./svg-wopj6hukrs";
import imgChatGptImage17DeJunDe202618320011 from "./7d00df325462389e1ece7b5fcc8c288f72e8e272.png";

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="[word-break:break-word] col-1 font-['Livvic:Medium',sans-serif] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#00063e] text-[36.159px] whitespace-nowrap">x = distância (milhões de km)</p>
      <p className="[word-break:break-word] col-1 font-['Livvic:Medium',sans-serif] leading-[normal] ml-[254.56px] mt-[86.78px] not-italic relative row-1 text-[#00063e] text-[36.159px] whitespace-nowrap">150</p>
      <div className="col-1 h-0 ml-[66.53px] mt-[65.09px] relative row-1 w-[439.694px]">
        <div className="absolute inset-[-1.45px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 439.694 2.89272">
            <path d="M0 1.44636H439.694" id="Vector 311" stroke="var(--stroke-0, #00063E)" strokeWidth="2.89272" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white h-[222.74px] relative rounded-[21.695px] shrink-0 w-[649.417px]">
      <div aria-hidden className="absolute border-[#26a9e0] border-[2.893px] border-solid inset-0 pointer-events-none rounded-[21.695px]" />
      <div className="content-stretch flex flex-col items-start pb-[4386.816px] pt-[44.837px] px-[43.391px] relative size-full">
        <Group />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-end justify-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#00063e] text-[36.159px] w-[650px]">Revise essa fórmula e tente novamente.</p>
      <Frame1 />
    </div>
  );
}

function Frame3() {
  return <div className="absolute bg-[#7447a4] left-[777.61px] rounded-[134.885px] size-[132px] top-[-0.39px]" />;
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[31.82px] h-[546px] items-center justify-end relative shrink-0 w-[910px]">
      <p className="[word-break:break-word] font-['Inter:Black',sans-serif] font-black leading-[normal] min-w-full not-italic relative shrink-0 text-[43.391px] text-[transparent] w-[min-content]">Naõ consegui encontrar o próximo planeta! Me ajude.</p>
      <Frame4 />
      <Frame3 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[149px] top-[39px]">
      <div className="absolute h-[272px] left-[149px] top-[39px] w-[640px]">
        <div className="absolute inset-[0_0_23.94%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 640 206.886">
            <path d={svgPaths.p3be89a00} fill="var(--fill-0, #FEF1C9)" id="Vector 312" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Livvic:SemiBold',sans-serif] leading-[normal] left-[176px] not-italic text-[#00063e] text-[36.159px] top-[84px] w-[585px]">Não consegui encontrar o próximo planeta. Por favor, me ajude!</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[870px] top-[77px]">
      <p className="[word-break:break-word] font-['Livvic:Black',sans-serif] leading-[normal] not-italic relative shrink-0 text-[50.603px] text-white whitespace-nowrap">X</p>
    </div>
  );
}

export default function ModalTenteNovamente() {
  return (
    <div className="bg-[#d4eef9] content-stretch flex gap-[14.464px] items-start overflow-clip p-[43.391px] relative rounded-[43.391px] size-full" data-name="Modal Tente Novamente">
      <Frame />
      <Group1 />
      <div className="absolute flex h-[643.017px] items-center justify-center left-[-69px] top-[133px] w-[530.697px]">
        <div className="flex-none rotate-[-15.14deg]">
          <div className="h-[558.261px] relative w-[398.758px]" data-name="ChatGPT Image 17 de jun. de 2026, 18_32_00 (1) 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImage17DeJunDe202618320011} />
          </div>
        </div>
      </div>
      <Frame2 />
    </div>
  );
}