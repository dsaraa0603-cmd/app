export const Hero = () => {
    return(
         <div className="pt-[32px] pl-[48px] pr-[48px] max-w-[1280px] m-auto">
            <div className="flex place-content-between text-[11px] tracking-[1.1px] text-[#1C1C17] font-['Manrope'] h-[47px] border-b-[1px] border-[#ECE8E0]">
              <p>VOLUME IV — ISSUE 18 — AUTUMN INQUIRIES</p>  
              <p className="text-[14px] tracking-[0.07px]">“Written with clarity, designed with restraint.”</p>
            </div>
            <div className="h-auto flex gap-[64px] mt-[64px] place-content-between">
                <div>
                    <div className="pb-[24px]">
                        <span className="text-[11px] text-[#A04028] tracking-[1.1px]">ARCHITECTURE & THOUGHT </span>
                    <span className="text-[16px]">—</span>
                    <span className="text-[11px] text-[#444748]"> LEAD ESSAY</span>
                    </div>
                    <h1 className="font-['Newsreader'] text-[56px] tracking-[-2.12px] text-[#1C1C17] leading-15 h-[216px] ">
                        The Quiet Architecture of <br />
                        Solitude: Designing Spaces <br />
                        for Contemplation
                    </h1>
                    <p className="font-['Manrope'] text-[#1C1C17] text-[19px] tracking-[-0.09px] h-[133px]">
                        An exploration of how intentional silence, daylight, and unadorned <br />
                        surfaces shape our capacity for deep reflection in an increasingly noisy <br />
                        world.
                    </p>
                  <div className="flex place-content-between text-[#1C1C17] text-[11px] border-t-[1px] pt-[16px] border-[#ECE8E0]">
                      <p>
                        JULIAN VANCE  ·  OCT 14, 2024  ·  7 MIN READ
                    </p>
                    <p className="flex text-[#1C1C17]">READ ESSAY <svg xmlns="http://www.w3.org/2000/svg" width="12" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></p>
                  </div>
                </div>
                <div className="mr-0">
                    <img
            src="https://i.postimg.cc/hPGDgWwC/Screenshot-2026-11-30-at-17-17-25.png"
            alt=""
            className="h-[570px] w-[456px] object-cover mb-[12px]"
          />
                    <p className="h-[14px] text-[11px] tracking-[0.88px] font-['Manrope'] font-semibold  text-[#1C1C17]">Plate I. — Sanctuary of Saint-Pierre, Firminy.</p>
                </div>
            </div>
         </div>     
    );
};