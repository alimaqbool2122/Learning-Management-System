import { assets } from "@/constants/assets";
import Image from "next/image";
const Preloader = ({ loading }) => {
  return (
    loading && (
      <div className="fixed top-0 left-0 w-full h-screen flex justify-center items-center bg-white z-50">
        <Image src={assets.loader} alt="Loader" width={200} height={200} />
      </div>
    )
  );
};

export default Preloader;
