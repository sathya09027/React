import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";
const Contact=()=>{
    return(
        <div className="text-center font-bold w-6/12 m-auto  p-3 bg-[#fff8ed]">
            <h1 className="font-bold text-3xl p-2 text-[#3A1D0B]">Contant Me</h1>
            <h2 className="font-semibold p-2 text-[#78716C]">Help & Support</h2>
            <h2 className="font-semibold p-2 text-[#78716C]">Partner with Us</h2>
            <h2 className="font-semibold p-2 text-[#78716C]">Ride with Us</h2>
            <div className="">
                <p className="text-[#3A1D0B]">
                    Follow us on Social media
                </p>
                <div className="flex gap-6 justify-center text-3xl mt-6">
                <a href="https://instagram.com" target="_blank" rel="noreferrer"
            className="text-pink-600 hover:scale-125 transition">
            <FaInstagram />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer"
            className="text-blue-700 hover:scale-125 transition">
            <FaLinkedin />
          </a>

          <a href="https://github.com" target="_blank" rel="noreferrer"
            className="text-gray-800 hover:scale-125 transition">
            <FaGithub />
          </a>
          </div>
            </div>
        </div>
    );
};
export default Contact;