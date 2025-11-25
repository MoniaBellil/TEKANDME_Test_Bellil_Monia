import universData from "../data/univers.json";
import UniversSection from "../components/UniversSection";
import Footer from "../components/Footer";

export default function UniversPage() {
  return (
    <main className="w-full flex flex-col items-center pt-24">

      
      <section className="w-full max-w-[1600px] mb-32 relative">
        <img
          src={universData.hero.image}
          className="w-full h-[900px] object-cover"
        />
        <h1 className="absolute top-[45%] left-1/2 -translate-x-1/2 text-white 
          text-[28px] md:text-[36px] text-center tracking-[0.15em] w-full px-6">
          {universData.hero.title}
        </h1>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white tracking-widest text-sm">
          SCROLL DOWN
        </div>
      </section>

   
      {universData.sections.map((section, i) => (
        <UniversSection key={i} section={section} />
      ))}

      <div className="h-20"></div>

      <Footer />

    </main>
  );
}
