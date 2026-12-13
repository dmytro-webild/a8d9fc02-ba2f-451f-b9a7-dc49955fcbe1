import Media from "@/components/kit/Media";

export default function HomePage() {
  return (
    <section id="hero" data-section="hero" className="relative h-svh w-full overflow-hidden bg-[#0d0c0c]">
      <div className="absolute inset-0">
        <Media
          src="https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797168738243-6zftgbir.jpg"
          alt="Architectural photograph of modern residence"
          className="w-full h-full object-cover filter contrast-[1.05]"
        />
      </div>
    </section>
  );
}
