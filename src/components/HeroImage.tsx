import Logo from "./Logo";

const HeroImage = () => (
  <div className="blinking-cursor flex aspect-square max-h-[70vh] w-full items-center justify-center rounded-lg bg-[#0F2A6B]">
    <Logo variant="dark" className="w-3/5" />
  </div>
);

export default HeroImage;
