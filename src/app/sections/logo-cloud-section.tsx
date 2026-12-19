import Icon11 from "../svgs/svg-icon11";
import Icon12 from "../svgs/svg-icon12";
import Icon13 from "../svgs/svg-icon13";
import MediaCard2, { type MediaCard2Data } from "../components/media-card2";
import { MediaCard2_styles } from "../_styles";

const MediaCard2_data: MediaCard2Data[] = [
    { alt: "Churdhar Trek", imgSrc: "/assets/cloned/images/churdhartrk.webp", text: "trek", text2: "Summit Views", text3: "Sacred Trail", description: "Shimla", title: "Churdhar Trek", description2: "High ridges & pine forests", description3: "A rewarding Himalayan summit trek to one of the highest peaks near Shimla, known for wide views and serene forest trails.", text4: "2-3 Days", text5: "3,647m", text6: "Custom quote", href: "https://wa.me/919805607017?text=Hi%20Maya%20Tour%20and%20Travel%2C%20I%20want%20details%20about%20the%20Churdhar%20Trek.", href2: "/treks/churdhar-trek#enquiry" },
    { alt: "Triund Trek", imgSrc: "/assets/cloned/images/triundtreak.webp", text: "trek", text2: "Ridge Views", text3: "Beginner Friendly", description: "Dhauladhar", title: "Triund Trek", description2: "Panoramic mountain ridge", description3: "Walk through oak forests and open ridgelines for spectacular Dhauladhar views, ideal for a relaxed Himalayan escape.", text4: "1-2 Days", text5: "2,850m", text6: "From ₹3,500", href: "https://wa.me/919805607017?text=Hi%20Maya%20Tour%20and%20Travel%2C%20I%20want%20details%20about%20the%20Triund%20Trek.", href2: "/treks/triund-trek#enquiry" },
    { alt: "Bhrigu Lake Trek", imgSrc: "/assets/cloned/images/bgtreak.webp", text: "trek", text2: "Alpine Lake", text3: "High Altitude", description: "Kullu Manali", title: "Bhrigu Lake Trek", description2: "A classic alpine adventure", description3: "Cross lush meadows and dramatic mountain terrain to reach a high-altitude lake beneath the peaks of Manali.", text4: "3-4 Days", text5: "4,300m", text6: "Custom quote", href: "https://wa.me/919805607017?text=Hi%20Maya%20Tour%20and%20Travel%2C%20I%20want%20details%20about%20the%20Bhrigu%20Lake%20Trek.", href2: "/treks/bhrigu-lake-trek#enquiry" },
    { alt: "Pin Parvati Pass Trek", imgSrc: "/assets/cloned/images/pinpvt.webp", text: "expedition", text2: "Challenging", text3: "High Pass", description: "Kullu / Lahul", title: "Pin Parvati Pass Trek", description2: "A legendary Himalayan pass", description3: "A demanding expedition linking the green Parvati Valley with the stark Pin Valley through a remote high mountain pass.", text4: "8-10 Days", text5: "5,319m", text6: "Custom quote", href: "https://wa.me/919805607017?text=Hi%20Maya%20Tour%20and%20Travel%2C%20I%20want%20details%20about%20the%20Pin%20Parvati%20Pass%20Trek.", href2: "/treks/pin-parvati-pass-trek#enquiry" }
];
export default function LogoCloudSection({ mediaCard2Data = MediaCard2_data } = {}) {
  return (
    <section className="block py-[1.3125rem] px-7 bg-background max-md:p-4 md:max-lg:p-6 2xl:py-[22.5px] 2xl:px-7.5">
      <div className="block max-w-400 px-[1.3125rem] mx-auto max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]">
        <div className="block">
          <section className="block py-6 overflow-hidden bg-background">
            <div className="block">
              <div className="mb-10 sm:mb-12">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold leading-4 tracking-[0.18em] uppercase text-[#a88639]">
                  TREK &amp; EXPEDITION STUDIO
                </span>
                <h2 className="mt-2.5 font-body text-2xl font-semibold leading-tight tracking-tight text-[#164033] sm:text-3xl lg:text-4xl" data-component="heading">
                  Himachal trails, mountain memories.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5d6b64] sm:text-base sm:leading-7">
                  Explore guided treks across Shimla, Kinnaur, Spiti, Kullu Manali, Chamba, Lahul and the Dhauladhar mountains.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
                {/* Left Column: Signature Treks */}
                <div className="flex min-w-0 flex-col">
                  <div className="flex min-w-0 items-center justify-between border-b border-[#dfe3d9] pb-3.5">
                    <h3 className="font-body text-xl font-semibold tracking-tight text-[#173329] sm:text-2xl" data-component="heading">
                      Signature Treks
                    </h3>
                    <a
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#a88639] transition hover:text-[#164033]"
                      data-component="link"
                      href="/treks"
                    >
                      View All Treks <span aria-hidden="true">→</span>
                    </a>
                  </div>

                  <div className="mt-6 grid flex-1 grid-cols-1 gap-5">
                    <a
                      className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#dfe3d9] bg-white shadow-[0_8px_24px_rgba(22,64,51,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a84c]/60 hover:shadow-[0_16px_36px_rgba(22,64,51,0.1)] sm:grid-cols-[1.05fr_1.65fr]"
                      data-component="link"
                      href="/treks/churdhar-trek"
                    >
                      <div className="relative min-h-[13rem] overflow-hidden sm:min-h-full">
                        <img
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          data-component="image"
                          alt="Churdhar Trek"
                          src="/assets/cloned/images/churdhar.webp"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e2920]/60 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#173329] backdrop-blur-sm">
                          2–3 Days · 3,647m
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a88639]">
                            Shimla, Himachal Pradesh
                          </p>
                          <h4 className="mt-1.5 font-body text-xl font-semibold leading-snug text-[#173329]" data-component="heading">
                            Churdhar Trek
                          </h4>
                          <p className="mt-2.5 line-clamp-3 text-xs leading-5 text-[#5d6b64] sm:text-[13px] sm:leading-[1.35rem]">
                            A breathtaking Himalayan summit trail offering sweeping panoramic views of majestic snow-capped peaks, pristine alpine landscapes, and sacred mountain surroundings. Experience the beauty of untouched nature as the trail winds through rugged terrain and peaceful valleys.
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-[#eef0e9] pt-3.5">
                          <span className="text-[11px] font-semibold text-[#68766e]">Summit Trail</span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#164033] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-colors group-hover:bg-[#BD8732]">
                            <Icon11 /> View Details
                          </span>
                        </div>
                      </div>
                    </a>

                    <a
                      className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#dfe3d9] bg-white shadow-[0_8px_24px_rgba(22,64,51,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a84c]/60 hover:shadow-[0_16px_36px_rgba(22,64,51,0.1)] sm:grid-cols-[1.05fr_1.65fr]"
                      data-component="link"
                      href="/treks/triund-trek"
                    >
                      <div className="relative min-h-[13rem] overflow-hidden sm:min-h-full">
                        <img
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          data-component="image"
                          alt="Triund Trek"
                          src="/assets/cloned/images/triund-trek-backpacking.webp"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e2920]/60 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#173329] backdrop-blur-sm">
                          1–2 Days · 2,850m
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a88639]">
                            Dharamshala, Dhauladhar
                          </p>
                          <h4 className="mt-1.5 font-body text-xl font-semibold leading-snug text-[#173329]" data-component="heading">
                            Triund Trek
                          </h4>
                          <p className="mt-2.5 line-clamp-3 text-xs leading-5 text-[#5d6b64] sm:text-[13px] sm:leading-[1.35rem]">
                            A scenic and beginner-friendly ridge trek offering breathtaking panoramic views of the majestic Dhauladhar mountain range. Perfect for first-time trekkers, winding through oak forests, lush meadows, and peaceful ridgelines.
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-[#eef0e9] pt-3.5">
                          <span className="text-[11px] font-semibold text-[#68766e]">Beginner Friendly</span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#164033] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-colors group-hover:bg-[#BD8732]">
                            <Icon11 /> View Details
                          </span>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Right Column: Trek Regions */}
                <div className="flex min-w-0 flex-col">
                  <div className="flex min-w-0 items-center justify-between border-b border-[#dfe3d9] pb-3.5">
                    <h3 className="font-body text-xl font-semibold tracking-tight text-[#173329] sm:text-2xl" data-component="heading">
                      Trek Regions
                    </h3>
                    <a
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#a88639] transition hover:text-[#164033]"
                      data-component="link"
                      href="/treks"
                    >
                      Explore Trails <span aria-hidden="true">→</span>
                    </a>
                  </div>

                  <div className="mt-6 flex flex-1 flex-col justify-between rounded-2xl border border-[#dfe3d9] bg-white p-6 shadow-[0_8px_24px_rgba(22,64,51,0.05)] sm:p-8">
                    <div>
                      <div className="flex items-center gap-4 border-b border-[#eef0e9] pb-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e6] text-[#9d7d32]">
                          <Icon12 />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-body text-xl font-semibold leading-snug text-[#173329]" data-component="heading">
                            Himachal Trek Desk
                          </h4>
                          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a88639]">
                            Serving every mountain region
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 divide-y divide-[#eef0e9]">
                        {[
                          ["Shimla & Kinnaur", "Churdhar, Rupin Pass, Yulla Kanda"],
                          ["Kullu Manali & Lahul", "Beas Kund, Bhrigu Lake, Kang-la"],
                          ["Spiti & Dhauladhar", "Parang-la, Triund, Kareri Lake"],
                        ].map(([title, detail]) => (
                          <a
                            href="/treks"
                            key={title}
                            className="group flex items-center justify-between gap-3 rounded-xl px-2 py-3.5 transition hover:bg-[#f7f7f3]"
                          >
                            <div className="flex min-w-0 items-center gap-3.5">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f4f1e6]/70 text-[#9d7d32] transition group-hover:bg-[#164033] group-hover:text-white">
                                <Icon12 />
                              </span>
                              <div className="min-w-0">
                                <p className="font-body text-sm font-semibold text-[#173329]">{title}</p>
                                <p className="mt-0.5 truncate text-xs text-[#68766e]">{detail}</p>
                              </div>
                            </div>
                            <span className="text-sm font-semibold text-[#a88639] transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                              →
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 space-y-5">
                      <blockquote className="rounded-r-xl border-l-2 border-[#BD8732] bg-[#f7f7f3] px-4 py-3.5 text-xs italic leading-5 text-[#526058] sm:text-[13px] sm:leading-6">
                        &ldquo;Choose a route by region, season and experience level. Our local trek team will help plan the right Himalayan itinerary.&rdquo;
                      </blockquote>

                      <a
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#164033] px-6 text-xs font-bold uppercase tracking-[0.1em] text-white shadow-sm transition hover:bg-[#BD8732]"
                        data-component="button"
                        href="https://wa.me/919805607017?text=Hi%2C%20please%20help%20me%20choose%20a%20Himachal%20trek."
                      >
                        <Icon13 /> Ask About a Trek
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="block" />
        <div className="block">
          <div className="flex mt-21 mb-10.5 justify-between items-end gap-[1.3125rem] max-lg:mt-24 max-lg:mb-12 max-md:flex-col max-lg:gap-6 max-md:[align-items:initial] 2xl:mt-22.5 2xl:mb-[2.8125rem] 2xl:gap-[22.5px]">
            <div className="block min-w-0">
              <span className="block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]">
                Featured routes
              </span>
              <h2 className="mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl" data-component="heading">
                Ready to walk. Still completely yours.
              </h2>
            </div>
            <a className="h-[37.3px] min-h-[2.1875rem] border border-solid border-accent flex min-w-0 py-[10.5px] px-7 rounded-full justify-center items-center gap-[0.4375rem] text-muted-foreground text-[0.625rem] font-bold leading-[0.875rem] tracking-[0.48px] uppercase bg-color-007 cursor-pointer max-md:h-[42.3px] max-lg:min-h-10 max-lg:py-3 max-lg:px-8 max-lg:gap-2 max-lg:text-[0.6875rem] max-lg:leading-[1rem] max-lg:tracking-[0.54px] md:max-lg:h-[3.6625rem] 2xl:h-10 2xl:min-h-[37.5px] 2xl:py-[11.3px] 2xl:px-7.5 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.51px]" data-component="button" href="/treks">
              View all routes
            </a>
          </div>
          <div className="grid pb-3.5 gap-[1.3125rem] overflow-auto grid-cols-4 max-lg:flex max-md:-mx-2 max-lg:pb-4 max-md:px-2 max-lg:gap-6 max-lg:grid-cols-[initial] 2xl:pb-[0.9375rem] 2xl:gap-[22.5px]">
            {mediaCard2Data.map((d, i) => <MediaCard2 key={i} d={d} styles={MediaCard2_styles[i]} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
