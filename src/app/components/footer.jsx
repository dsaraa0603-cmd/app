export const Footer = () => {
    return(
        <div className="p-[48px] bg-[#F7F3EC] h-[302px] max-w-[1280px] m-auto text-[black]">
            <div className="flex place-content-between ">
                <div className="flex flex-col gap-[8px] w-[378px]">
                    <h3 className="text-[22px] font-['Newsreader'] tracking-[-0.11px]">
                        The Monograph
                    </h3>
                    <p className="text-[14px] font-['Manrope'] tracking-[0.07px] leading-5">
                        An independent editorial quarterly exploring long-form <br />
                        architectural essays, continental criticism, and <br />
                        contemporary aesthetics.
                    </p>
                </div>
                <div className="w-[365px]">
                    <p className="text-[11px] font-['Manrope'] tracking-[0.88px]">
                        CURATED INQUIRIES
                    </p>
                    <div className=" flex flex-wrap gap-[8px]">
                        <span className="text-[11px] font-['Manrope'] tracking-[0.88px] bg-[#E6E2DB] pt-[4px] pr-[8px] pb-[4px] pl-[8px] rounded-[2px]">Architectural Theory</span>
                        <span className="text-[11px] font-['Manrope'] tracking-[0.88px] bg-[#E6E2DB] pt-[4px] pr-[8px] pb-[4px] pl-[8px] rounded-[2px]">Continental Philosophy</span>
                        <span className="text-[11px] font-['Manrope'] tracking-[0.88px] bg-[#E6E2DB] pt-[4px] pr-[8px] pb-[4px] pl-[8px] rounded-[2px]">Print Culture</span>
                        <span className="text-[11px] font-['Manrope'] tracking-[0.88px] bg-[#E6E2DB] pt-[4px] pr-[8px] pb-[4px] pl-[8px] rounded-[2px]">Typography</span>
                        <span className="text-[11px] font-['Manrope'] tracking-[0.88px] bg-[#E6E2DB] pt-[4px] pr-[8px] pb-[4px] pl-[8px] rounded-[2px]">Spatial Poetics</span>
                    </div>
                </div>
                <div className="w-[378px]">
                    <p className="text-[11px] font-['Manrope'] tracking-[0.88px] leading-5">
                        THE READING DISPATCH
                    </p>
                    <p className="text-[14px] font-['Manrope'] tracking-[0.07px] leading-5">
                        Bi-weekly long-form selections and archival marginalia <br />
                        delivered to your inbox.
                    </p>
                    <div className="flex gap-[12px] pt-[20px]">
              <p className="text-[14px] text-[#747878] w-[252px] h-[40px] pt-[9px] pr-[8px] pl-[8px] pb-[10px] border-[1px] border-[#c4c7c7] bg-[#ffffff]">You email address</p>
              <p className="text-[12px] text-[#ffffff] bg-black h-[32px] w-[104px] mt-[2.5px] pt-[8px] pr-[16px] pl-[16px] pb-[8px]">SUBSCRIBE</p>
         </div>
                </div>
            </div>
            <div className="flex place-content-between mt-[80px]">
                <p className="text-[11px] font-['Manrope'] tracking-[0.88px]">© 2025 The Monograph Publishing Group. All rights reserved.</p>
                <div className="flex gap-[16px]">
                    <span className="text-[11px] font-['Manrope'] tracking-[0.88px]">Colophon</span>
                    <span className="text-[11px] font-['Manrope'] tracking-[0.88px]">Index</span>
                    <span className="text-[11px] font-['Manrope'] tracking-[0.88px]">Syndication</span>
                </div>
            </div>
        </div>
    );
};