export const Header = () => {
    return(
        <header className="flex place-content-between pl-[48px] pr-[48px] h-[80px] items-center text-gray-700 font-['Manrope'] border-b-[1px] border-[#F1EDE6] max-w-[1280px] m-auto" >
        <h1 className=" font-bold font-['Newsreader'] text-[28px] text-black">The Monograph</h1>
        <div className="flex gap-[32px] tracking-[1.6px] font-[16px]">
            <nav className="border-b-[1px]">ESSAYS</nav>
            <nav>ARCHIVE</nav>
            <nav>ABOUT</nav>
            <nav>NEWSTELLER</nav>
            <nav>SEARCH</nav>
        </div>
        <nav className="font-[16px]">ACCOUNT</nav>
    </header>
    );
};