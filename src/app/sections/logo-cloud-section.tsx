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
          <section className="block py-[1.3125rem] px-7 overflow-hidden bg-background max-md:p-4 md:max-lg:p-6 2xl:py-[22.5px] 2xl:px-7.5">
            <div className="block max-w-400 px-[1.3125rem] max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]">
              <div className="block mb-14 max-md:mb-12 md:max-lg:mb-16 2xl:mb-15">
                <span className="block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]">
                  {"TREK & EXPEDITION STUDIO"}
                </span>
                <h2 className="mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl" data-component="heading">
                  {"Himachal trails, mountain memories. "}
                </h2>
                <p className="block mt-[1.3125rem] leading-[1.4375rem] max-w-[31.5rem] max-lg:mt-6 max-lg:text-base max-lg:leading-6.5 max-lg:max-w-xl 2xl:mt-[22.5px] 2xl:text-[0.9375rem] 2xl:leading-[1.5rem] 2xl:max-w-[33.75rem]">
                  Explore guided treks across Shimla, Kinnaur, Spiti, Kullu Manali, Chamba, Lahul and the Dhauladhar mountains.
                </p>
              </div>
              <div className="grid gap-[2.1875rem] grid-cols-2 max-lg:gap-10 max-lg:grid-cols-1 2xl:gap-[37.5px]">
                <div className="flex min-w-0 flex-col">
                  <div className="border-b border-solid border-b-border flex min-w-0 pb-3.5 justify-between items-center max-lg:pb-4 2xl:pb-[0.9375rem]">
                    <h3 className="block min-w-0 text-color-003 font-body text-[1.3125rem] font-semibold leading-7 max-lg:text-2xl max-lg:leading-8 2xl:text-[1.4375rem] 2xl:leading-7.5" data-component="heading">
                      Signature Treks
                    </h3>
                    <a className="block min-w-0 text-primary text-[0.5rem] font-bold leading-[0.8125rem] tracking-[0.84px] uppercase cursor-pointer max-lg:text-[0.625rem] max-lg:leading-[0.875rem] max-lg:tracking-[0.96px] 2xl:text-[0.5625rem] 2xl:leading-[0.875rem] 2xl:tracking-[0.9px] hover:text-color-019 hover:outline-color-019 hover:[text-decoration-color:var(--color-019)]" data-component="link" href="/treks">
                      View All Treks
                    </a>
                  </div>
                  <div className="grid min-w-0 mt-[1.3125rem] flex-1 gap-[17.5px] grid-cols-1 max-lg:mt-6 max-lg:gap-5 2xl:mt-[22.5px] 2xl:gap-[1.175rem]">
                    <a className="border border-solid border-accent grid rounded-[10.5px] overflow-hidden bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] cursor-pointer grid-cols-[1fr_1.857fr] h-full max-md:block max-lg:rounded-xl max-md:grid-cols-[initial] 2xl:rounded-[11.3px]" data-component="link" href="/treks/churdhar-trek">
                      <div className="h-full min-h-[226.1px] block relative min-w-0 overflow-hidden max-md:h-48 max-md:min-h-[12rem] md:max-lg:min-h-[11.2625rem] 2xl:min-h-[15.1rem]">
                        <img className="w-full block absolute top-0 left-0 max-w-full overflow-clip object-cover align-middle h-full" data-component="image" alt="Churdhar Trek" src="/assets/cloned/images/churdhar.webp" />
                        <div className="h-full block absolute top-0 inset-x-0" style={{ backgroundImage: "linear-gradient(to top, var(--clr-16), var(--clr-1), var(--clr-1))" }} />
                      </div>
                      <div className="block min-w-0 p-[17.5px] max-md:p-4 md:max-lg:p-5 2xl:p-[1.175rem]">
                        <p className="block mb-[3.5px] text-[0.5rem] font-bold leading-[0.75rem] tracking-[2.31px] uppercase max-lg:mb-1 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[2.64px] 2xl:mb-1 2xl:tracking-[2.48px]">Shimla, Himachal Pradesh</p>
                        <h4 className="block mb-[3.5px] font-body text-lg font-semibold leading-[1.5625rem] max-lg:mb-1 max-lg:text-xl max-lg:leading-7 2xl:mb-1 2xl:text-[1.1875rem] 2xl:leading-[1.625rem]" data-component="heading">Churdhar Trek</h4>
                        <p className="mb-[10.5px] text-[0.6875rem] leading-[1.0625rem] max-lg:mb-3 max-lg:text-xs max-lg:leading-[1.25rem] 2xl:mb-[11.3px] 2xl:leading-[1.125rem]">A breathtaking Himalayan summit trail offering sweeping panoramic views of majestic snow-capped peaks, pristine alpine landscapes, and sacred mountain surroundings. Experience the beauty of untouched nature as the trail winds through rugged terrain, peaceful valleys, and awe-inspiring high-altitude scenery, creating an unforgettable adventure in the heart of the Himalayas.</p>
                        <div className="flex items-center gap-[10.5px] max-lg:gap-3 2xl:gap-[11.3px]">
                          <div style={{backgroundColor: '#BD8732'}} className="h-[2.1875rem] min-h-[2.1875rem] flex min-w-0 py-[0.4375rem] px-3.5 rounded-full justify-center items-center gap-[0.4375rem] text-color-001 text-[0.5rem] font-bold leading-[0.75rem] tracking-[0.39px] uppercase bg-color-006 max-lg:h-10 max-lg:min-h-10 max-lg:py-2 max-lg:px-4 max-lg:gap-2 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[0.44px] 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[7.5px] 2xl:px-[0.9375rem] 2xl:gap-[7.5px] 2xl:tracking-[0.41px] hover:bg-primary">
                            <Icon11 /> View Details
                          </div>
                        </div>
                      </div>
                    </a>
                    <a className="block" data-component="link" href="/treks/triund-trek">
                      <div className="border border-solid border-accent grid rounded-[10.5px] overflow-hidden bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] cursor-pointer grid-cols-[1fr_1.857fr] max-md:block max-lg:rounded-xl max-md:grid-cols-[initial] 2xl:rounded-[11.3px]">
                        <div className="h-full min-h-[15.2rem] block relative min-w-0 overflow-hidden max-md:h-48 max-md:min-h-[12rem] md:max-lg:min-h-[11.2625rem] 2xl:min-h-[15.1rem]">
                          <img className="w-full block absolute top-0 left-0 max-w-full overflow-clip object-cover align-middle h-full" data-component="image" alt="Triund Trek" src="/assets/cloned/images/triund-trek-backpacking.webp" />
                          <div className="h-full block absolute top-0 inset-x-0" style={{ backgroundImage: "linear-gradient(to top, var(--clr-16), var(--clr-1), var(--clr-1))" }} />
                        </div>
                        <div className="block min-w-0 p-[17.5px] max-md:p-4 md:max-lg:p-5 2xl:p-[1.175rem]">
                          <p className="block mb-[3.5px] text-[0.5rem] font-bold leading-[0.75rem] tracking-[2.31px] uppercase max-lg:mb-1 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[2.64px] 2xl:mb-1 2xl:tracking-[2.48px]">Dharamshala, Dhauladhar</p>
                          <h4 className="block mb-[3.5px] font-body text-lg font-semibold leading-[1.5625rem] max-lg:mb-1 max-lg:text-xl max-lg:leading-7 2xl:mb-1 2xl:text-[1.1875rem] 2xl:leading-[1.625rem]" data-component="heading">Triund Trek</h4>
                          <p className="mb-[10.5px] text-[0.6875rem] leading-[1.0625rem] max-lg:mb-3 max-lg:text-xs max-lg:leading-[1.25rem] 2xl:mb-[11.3px] 2xl:leading-[1.125rem]">A scenic and beginner-friendly ridge trek offering breathtaking panoramic views of the majestic Dhauladhar mountain range. Perfect for first-time trekkers, this trail takes you through beautiful mountain landscapes, lush green meadows, and peaceful surroundings, providing an unforgettable Himalayan trekking experience without demanding technical climbing skills.</p>
                          <div className="flex items-center gap-[10.5px] max-lg:gap-3 2xl:gap-[11.3px]">
                            <div style={{backgroundColor: '#BD8732'}} className="h-[2.1875rem] min-h-[2.1875rem] flex min-w-0 py-[0.4375rem] px-3.5 rounded-full justify-center items-center gap-[0.4375rem] text-color-001 text-[0.5rem] font-bold leading-[0.75rem] tracking-[0.39px] uppercase bg-color-006 max-lg:h-10 max-lg:min-h-10 max-lg:py-2 max-lg:px-4 max-lg:gap-2 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[0.44px] 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[7.5px] 2xl:px-[0.9375rem] 2xl:gap-[7.5px] 2xl:tracking-[0.41px] hover:bg-primary">
                              <Icon11 /> View Details
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="flex min-w-0 flex-col">
                  <div className="border-b border-solid border-b-border flex min-w-0 pb-3.5 justify-between items-center max-lg:pb-4 2xl:pb-[0.9375rem]">
                    <h3 className="block min-w-0 text-color-003 font-body text-[1.3125rem] font-semibold leading-7 max-lg:text-2xl max-lg:leading-8 2xl:text-[1.4375rem] 2xl:leading-7.5" data-component="heading">
                      Trek Regions
                    </h3>
                    <a className="block min-w-0 text-primary text-[0.5rem] font-bold leading-[0.8125rem] tracking-[0.84px] uppercase cursor-pointer max-lg:text-[0.625rem] max-lg:leading-[0.875rem] max-lg:tracking-[0.96px] 2xl:text-[0.5625rem] 2xl:leading-[0.875rem] 2xl:tracking-[0.9px] hover:text-color-019 hover:outline-color-019 hover:[text-decoration-color:var(--color-019)]" data-component="link" href="/treks">
                      Explore Trails
                    </a>
                  </div>
                  <div className="border border-solid border-accent flex min-w-0 mt-[1.3125rem] p-[2.1875rem] rounded-[10.5px] flex-col flex-1 bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-lg:mt-6 max-md:p-8 max-lg:rounded-xl md:max-lg:p-10 2xl:mt-[22.5px] 2xl:p-[37.5px] 2xl:rounded-[11.3px]">
                    <div className="flex min-w-0 mb-7 items-center gap-3.5 max-lg:mb-8 max-lg:gap-4 2xl:mb-7.5 2xl:gap-[0.9375rem]">
                      <div className="border border-solid border-border flex min-w-0 rounded-[14px] justify-center items-center text-primary w-[2.625rem] h-[2.625rem] max-lg:rounded-2xl max-md:w-[40.45px] max-lg:h-12 md:max-lg:w-12 2xl:rounded-[15px] 2xl:w-[2.8125rem] 2xl:h-[2.8125rem]">
                        <Icon12 />
                      </div>
                      <div className="block min-w-0">
                        <h4 className="block font-body text-lg font-semibold leading-[1.5625rem] max-lg:text-xl max-lg:leading-7 2xl:text-[1.1875rem] 2xl:leading-[1.625rem]" data-component="heading">Himachal Trek Desk</h4>
                        <p className="block text-[0.5rem] font-bold leading-[0.75rem] tracking-[1.54px] uppercase max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[1.76px] 2xl:tracking-[1.65px]">Serving every mountain region</p>
                      </div>
                    </div>
                    <div className="block min-w-0 mb-7 max-lg:mb-8 2xl:mb-7.5">
                      {[
                        ["Shimla & Kinnaur", "Churdhar, Rupin Pass, Yulla Kanda"],
                        ["Kullu Manali & Lahul", "Beas Kund, Bhrigu Lake, Kang-la"],
                        ["Spiti & Dhauladhar", "Parang-la, Triund, Kareri Lake"],
                      ].map(([title, detail]) => (
                        <div className="border-b border-solid border-b-border flex min-w-0 mb-[10.5px] pb-[10.5px] items-center gap-[10.5px] max-lg:mb-3 max-lg:pb-3 max-lg:gap-3 2xl:mb-[11.3px] 2xl:pb-[11.3px] 2xl:gap-[11.3px]" key={title}>
                          <Icon12 />
                          <div className="block min-w-0">
                            <p className="block font-body text-[0.6875rem] font-semibold leading-[1.0625rem] max-lg:text-xs max-lg:leading-[1.25rem] 2xl:text-[0.75rem] 2xl:leading-[1.125rem]">{title}</p>
                            <p className="block text-[0.5625rem] leading-[0.8125rem] text-muted-foreground max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem]">{detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border border-solid border-border block min-w-0 mb-7 p-[1.3125rem] rounded-[14px] italic max-lg:mb-8 max-lg:p-6 max-lg:rounded-2xl 2xl:mb-7.5 2xl:p-[22.5px] 2xl:rounded-[15px]">
                      <p className="block text-[0.6875rem] leading-[1.0625rem] max-lg:text-xs max-lg:leading-[1.25rem] 2xl:leading-[1.125rem]">
                        "Choose a route by region, season and experience level. Our local trek team will help plan the right Himalayan itinerary."
                      </p>
                    </div>
                    <a className="h-11 min-h-[2.1875rem] flex min-w-0 py-3.5 px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-background text-[0.625rem] font-bold leading-[0.875rem] tracking-[0.48px] uppercase bg-primary cursor-pointer w-full max-md:h-[4.0375rem] max-lg:min-h-10 max-lg:py-4 max-lg:px-5 max-lg:gap-2 max-lg:text-[0.6875rem] max-lg:leading-[1rem] max-lg:tracking-[0.54px] md:max-lg:h-[48.3px] 2xl:h-11.5 2xl:min-h-[37.5px] 2xl:py-[0.9375rem] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.51px] hover:bg-clr-32" data-component="button" href="https://wa.me/919805607017?text=Hi%2C%20please%20help%20me%20choose%20a%20Himachal%20trek.">
                      <Icon13 /> Ask About a Trek
                    </a>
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
