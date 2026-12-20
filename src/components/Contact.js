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
            <h1 className="font-bold text-lg p-2 text-[#3A1D0B]">Contant Me</h1>
            <h2 className="font-semibold p-2 text-[#78716C]">Help & Support</h2>
            <h2 className="font-semibold p-2 text-[#78716C]">Partner with Us</h2>
            <h2 className="font-semibold p-2 text-[#78716C]">Ride with Us</h2>
            <div>
                <p className="text-[#3A1D0B]">
                    Follow us on Social media
                </p>
                <a
                href="https://facebook.com"
                 target="_blank"
                 rel="noreferrer"
                 className="hover:text-blue-600"
                >
               <FaFacebook />
               </a>
            </div>
        </div>
    );
};
export default Contact;