import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

const Footer=()=>{
    return(
        <footer className="bg-[#3A1D0B] text-[#FFF8ED py-6 mt-6">
            <div className="flex flex-col gap-3 items-center">
            <h1 className="text-3xl font-bold text-[#EA580C]">FoodiGo</h1>
            <p className="text-sm text-[#F5DCC3]">Good Food. Great Mood. Delivered To You.</p>
            <div className="flex text-xl gap-5 my-2">
                <a href="https://facebook.com" target="_blank" rel="norefferer" className="cursor-pointer scale-125 hover:text-[#EA580C] transition"><FaFacebook /></a>
                <a href="https://instagram.com" target="_blank" rel="norefferer" className="cursor-pointer scale-125 hover:text-[#EA580C] transition"><FaInstagram /></a>
                <a href="https://linkedin.com" target="_blank" rel="norefferer" className="cursor-pointer scale-125 hover:text-[#EA580C] transition"><FaLinkedin /></a>
                <a href="https://twitter.com" target="_blank" rel="norefferer" className="cursor-pointer scale-125 hover:text-[#EA580C] transition"><FaTwitter /></a>
              
            </div>
            <hr className="w-full h-1px my-5 border-[#C08A5B]"/>
            <p className="text-sm text-center text-[#F5DCC3]"> © 2026 Foodigo. All Rights Reserved.</p>
            </div>

        </footer>
    );
};
export default Footer;