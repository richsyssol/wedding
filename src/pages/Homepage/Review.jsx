import { FaArrowRight } from "react-icons/fa";

const GoogleReviewButton = () => {
  const reviewUrl =
    "https://www.google.com/search?q=weddingstore&oq=weddingstore&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDIGCAEQRRg8MgcIAhAAGIAEMgYIAxAAGB4yCggEEAAYgAQYogQyCggFEAAYgAQYogQyCggGEAAYgAQYogQyBggHEEUYPdIBCDY2MDdqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8&zx=1764396759512&no_sw_cr=1&lqi=Cgx3ZWRkaW5nc3RvcmVaDiIMd2VkZGluZ3N0b3JlkgENd2VkZGluZ19zdG9yZQ#lkt=LocalPoiReviews&rlimm=122292594410769838&lrd=0x3bddeb596b5ee7e9:0x1b278777883cdae,3,,,,";

  return (
    <div className="flex justify-center items-center py-5">
      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-black px-6 py-2 rounded-lg font-bold 
                 transition-all duration-300 ease-in-out 
                 border-2 border-pink-500 
                 hover:bg-gradient-to-r from-pink-600 to-pink-700 hover:text-white 
                 transform hover:-translate-y-1 hover:scale-105 
                 shadow-md hover:shadow-orange-500/30 
                 flex items-center gap-2 group"
      >
        Write a Review
        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </div>
  );
};

export default GoogleReviewButton;
