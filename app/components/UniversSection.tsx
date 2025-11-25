import React from "react";

export default function UniversSection({ section }: any) {

 
  if (section.type === "text+two") {
    return (
      <section className="w-full max-w-[1600px] mx-auto mb-20 px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <div className="order-1 lg:order-none text-[14px] md:text-[15px] leading-[25px] md:leading-[27px] text-[#444] space-y-4">
            {section.text.map((t: string, i: number) => (
              <p key={i}>{t}</p>
            ))}
          </div>

          <img
            src={section.images[0]}
            className="w-full h-[260px] sm:h-[320px] md:h-[420px] lg:h-[480px] object-cover"
          />

          <img
            src={section.images[1]}
            className="w-full h-[260px] sm:h-[320px] md:h-[420px] lg:h-[480px] object-cover"
          />

        </div>
      </section>
    );
  }


  if (section.type === "image+text") {
    return (
      <section className="w-full max-w-[1600px] mx-auto mb-20 px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <img
            src={section.image}
            className="w-full h-[260px] sm:h-[320px] md:h-[420px] lg:h-[500px] object-cover"
          />

          <div className="flex items-center justify-center px-2 md:px-0">
            <p className="text-[14px] md:text-[15px] text-[#444] leading-[25px] md:leading-[27px] max-w-[360px] text-center lg:text-left">
              {section.text}
            </p>
          </div>

          <img
            src="/images/univers/5.png"
            className="w-full h-[260px] sm:h-[320px] md:h-[420px] lg:h-[500px] object-cover"
          />

        </div>
      </section>
    );
  }

  if (section.type === "two") {
    return (
      <section className="w-full max-w-[1600px] mx-auto mb-24 px-4 lg:px-8">

        {/* TOP LINE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-20 mb-16">

          <p className="text-[14px] md:text-[15px] leading-[25px] md:leading-[27px] text-[#444] max-w-[420px]">
            Parce que nous venons d’un monde d’artisans, nous savons apprécier...
          </p>

          <img src="/images/univers/40.png" className="w-full h-[250px] sm:h-[320px] md:h-[420px] lg:h-[480px] object-cover" />
          <img src="/images/univers/41.png" className="w-full h-[250px] sm:h-[320px] md:h-[420px] lg:h-[480px] object-cover" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-20">

          <img src="/images/univers/50.png" className="w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[380px] object-cover" />
          <img src="/images/univers/51.png" className="w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[380px] object-cover" />

          <p className="text-[14px] md:text-[15px] leading-[25px] md:leading-[27px] text-[#444] max-w-[420px] mt-4 lg:mt-0">
            Notre ADN est artisanal, issu de la Menuiserie Rossi...
          </p>

        </div>

      </section>
    );
  }

  if (section.type === "approche") {
    return (
      <section className="w-full max-w-[1600px] mx-auto mt-32 mb-40 px-4 lg:px-0">

        <div className="text-center mb-10">
          <h2 className="text-[22px] sm:text-[26px] lg:text-[36px] tracking-[0.25em] mb-3">
            {section.title}
          </h2>
          <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-gray-600 leading-relaxed">
            {section.subtitle}
          </p>
        </div>

        <div className="relative w-full h-[380px] sm:h-[480px] md:h-[650px] lg:h-[820px]">

          <img src={section.image} className="w-full h-full object-cover" />

          <p
            className="
              absolute bottom-4 sm:bottom-10 lg:bottom-20
              left-4 sm:left-8 lg:left-20
              text-white
              text-[12px] sm:text-[14px] lg:text-[15px]
              leading-[20px] sm:leading-[24px] lg:leading-[26px]
              max-w-[300px] sm:max-w-[380px] lg:max-w-[500px]
            "
          >
            {section.text}
          </p>

          <div
            className="
              absolute
              bottom-2 right-2
              sm:bottom-6 sm:right-6
              lg:bottom-10 lg:right-10
              border-[4px] sm:border-[6px] lg:border-[8px]
              border-white shadow-2xl
            "
          >
            <img
              src="/images/univers/99.png"
              className="w-[160px] h-[130px] sm:w-[240px] sm:h-[200px] lg:w-[420px] lg:h-[340px] object-cover"
            />
          </div>

        </div>

      </section>
    );
  }

  return null;
}
