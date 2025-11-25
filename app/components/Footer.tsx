export default function Footer() {
    return (
      <footer className="w-full border-t border-[#DCDCDC] mt-32 py-10">
        <div className="w-full max-w-[1600px] mx-auto px-6">
  
          <div className="
            grid grid-cols-1 
            sm:grid-cols-3 
            gap-6 
            mb-10 
            text-[13px] 
            text-[#444]
            text-center sm:text-left
          ">
  
            <div className="space-y-1">
              <p>2, boulevard de France</p>
              <p>98000 Monaco</p>
            </div>
  
            <div className="space-y-1 sm:text-center">
              <p>Linkedin</p>
              <p>Instagram</p>
            </div>

            <div className="space-y-1 text-center sm:text-right">
              <p>(+377) 37 70 31 36</p>
              <p>exquisse@menuiserie-rossi.mc</p>
            </div>
            </div>
         
           <div className="w-full h-[1px] bg-[#E5E5E5] mb-6"></div>
  
           <div className="
            flex flex-col sm:flex-row 
            items-center sm:justify-between 
            gap-4 
            text-[11px] 
            tracking-wider 
            text-gray-500
          ">
            <span>2025 © EXQUISSE</span>
            <span>MENTIONS LÉGALES</span>
          </div>
  
        </div>
      </footer>
    );
  }
  