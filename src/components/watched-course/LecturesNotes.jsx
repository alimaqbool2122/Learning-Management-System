import { DownloadIcon } from "../svg/Icons";

const LecturesNotes = () => {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-center sm:justify-between space-y-4 sm:space-y-0">
        <h2 className="text-xl md:text-2xl font-semibold">Lecture Notes</h2>
        <button className="flex items-center gap-2 px-6 py-3 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-base font-semibold capitalize duration-500 ease-linear hover:bg-transparent hover:border-[#FF6636]">
          <DownloadIcon />
          Download Notes
        </button>
      </div>
      <div className="space-y-5">
        <p className="text-sm text-gray-700">
          In ut aliquet ante. Curabitur mollis tincidunt turpis, sed aliquam
          mauris finibus vel. Praesent eget mi in mi maximus egestas. Mauris
          eget ipsum in justo bibendum pellentesque. Sed id arcu in arcu
          ullamcorper eleifend condimentum quis diam. Phasellus tempus, urna ut
          auctor mattis, nisi nunc tincidunt lorem, eu egestas augue lectus sit
          amet sapien. Maecenas tristique aliquet massa, a venenatis augue
          tempor in. Aliquam turpis urna, imperdiet in lacus a, posuere suscipit
          augue.
        </p>
        <p className="text-sm text-gray-700">
          Nullam non quam a lectus finibus varius nec a orci. Aliquam efficitur
          sem cursus elit efficitur lacinia Morbi sit amet pretium tellus. Donec
          blandit <b>fermentum tincidunt</b>. Proin iaculis sem et imperdiet
          tristique. Nam varius ac nisl id sodales. Donec iaculis interdum
          mattis. Curabitur posuere ultricies diam in egestas. Donec id diam et
          lacus pharetra vestibulum a id est. Mauris vestibulum massa quis elit
          feugiat, dictum maximus ipsum pellentesque. Sed elementum, libero id
          lacinia aliquet, purus nibh consectetur mauris, eget interdum mi lacus
          vitae sem.
        </p>
        <p className="text-sm text-gray-700">
          Donec congue aliquam lorem nec congue. Suspendisse eu risus mattis,
          interdum ante sed, fringilla urna. Praesent mattis dictum sapien a
          lacinia. Ut scelerisque magna aliquet, <b>blandit arcu quis</b>,
          consequat purus. Suspendisse eget scelerisque felis. Integer vulputate
          urna laoreet purus vehicula condimentum. Donec quis luctus quam.
          Curabitur quis molestie ante. Nam pharetra sagittis varius. Sed
          ullamcorper facilisis bibendum.
        </p>
      </div>
    </div>
  );
};

export default LecturesNotes;
