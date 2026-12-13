import Media from "@/components/kit/Media";

export default function HomePage() {
  return (
    <section id="hero" data-section="hero" className="relative h-svh w-full overflow-hidden bg-[#0d0c0c]">
      <div className="absolute inset-0">
        <Media
          src="https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694151.jpg"
          alt="Architectural photograph of modern residence"
          className="w-full h-full object-cover filter contrast-[1.05]"
        />
      </div>
    </section>
  );
}
