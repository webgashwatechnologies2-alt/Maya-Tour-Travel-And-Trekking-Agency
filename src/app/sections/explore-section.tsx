import Icon22 from "../svgs/svg-icon22";
import Icon23 from "../svgs/svg-icon23";
import Icon24 from "../svgs/svg-icon24";
import Logo, { type LogoData } from "../components/logo";
import ListRow2 from "../components/list-row2";
import ListRow3 from "../components/list-row3";
import Icon25 from "../svgs/svg-icon25";
import { Logo_styles, ListRow2_styles, ListRow2_styles2, ListRow3_styles } from "../_styles";
import { listRow2Data as listRow2DataContent, listRow2Data2 as listRow2Data2Content, listRow3Data as listRow3DataContent } from "../content";
const Logo_data: LogoData[] = [
    { ariaLabel: "WhatsApp", href: "https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20would%20like%20to%20plan%20a%20trip.", ariahidden: "true", fill: "none", stroke: "currentColor", xmlns: "http://www.w3.org/2000/svg", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", icon: <>
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </> }
];

export default function ExploreSection({ logos = Logo_data, listRow2Data = listRow2DataContent, listRow2Data2 = listRow2Data2Content, listRow3Data = listRow3DataContent } = {}) {
  return (
    <div className="block max-w-400 py-17.5 px-[2.1875rem] mx-auto max-md:py-16 max-md:px-6 md:max-lg:py-20 md:max-lg:px-10 2xl:py-[4.6875rem] 2xl:px-[37.5px]">
      <div className="grid gap-10.5 grid-cols-6 max-lg:gap-12 max-md:grid-cols-1 md:max-lg:grid-cols-2 2xl:gap-[2.8125rem]">
        <div className="block min-w-0 col-start-[span_2] col-end-[span_2] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]">
          <a href="/" aria-label="Maya Tours home" className="inline-flex w-fit">
            <img style={{borderRadius :'100%'}} className="h-[3.0625rem] w-[3.0625rem] block max-w-full overflow-clip object-cover align-middle max-lg:h-14 max-lg:w-14 2xl:h-[52.5px] 2xl:w-[52.5px]" data-component="image" alt="Maya Tour Travel and Trekking Agency" height="90" src="/assets/cloned/images/maya-logo-updated.jpeg" width="270" />
          </a>
          <p className="block mt-[17.5px] text-muted-foreground text-xs leading-5 max-w-[17.5rem] max-lg:mt-5 max-lg:leading-[1.4375rem] max-lg:[font-size:inherit] max-lg:max-w-xs 2xl:mt-[1.175rem] 2xl:text-[0.8125rem] 2xl:leading-[1.3125rem] 2xl:max-w-[18.75rem]">
            Private Himachal journeys rooted in local expertise. Crafting bespoke mountain treks, remote valley expeditions, spiritual circuits, and immersive slow travel experiences.
          </p>
          <div className="block mt-[17.5px] text-muted-foreground text-[0.6875rem] leading-3.5 max-lg:mt-5 max-lg:text-xs max-lg:leading-4 2xl:mt-[1.175rem] 2xl:leading-[0.9375rem]">
            <a className="flex items-center gap-[0.4375rem] max-lg:gap-2 2xl:gap-[7.5px] hover:text-primary" href="https://maps.google.com/?q=Shimla%2C+Himachal+Pradesh" target="_blank" rel="noopener noreferrer">
              <Icon22 />
              <span className="block min-w-0">
                Shimla, Himachal Pradesh, India
              </span>
            </a>
            <a className="flex mt-[0.4375rem] items-center gap-[0.4375rem] cursor-pointer max-lg:mt-2 max-lg:gap-2 2xl:mt-[7.5px] 2xl:gap-[7.5px] hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="mailto:info@mayatourtravelandtrekkingagency.com">
              <Icon23 />
              <span className="block min-w-0">
                info@mayatourtravelandtrekkingagency.com
              </span>
            </a>
            <a className="flex mt-[0.4375rem] items-center gap-[0.4375rem] cursor-pointer max-lg:mt-2 max-lg:gap-2 2xl:mt-[7.5px] 2xl:gap-[7.5px] hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="tel:+91 98056 07017">
              <Icon24 />
              <span className="block min-w-0">
                +91 98056 07017
              </span>
            </a>
            <a className="flex mt-[0.4375rem] items-center gap-[0.4375rem] cursor-pointer max-lg:mt-2 max-lg:gap-2 2xl:mt-[7.5px] 2xl:gap-[7.5px] hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="tel:+91 86288 40599">
              <Icon24 />
              <span className="block min-w-0">
                +91 86288 40599
              </span>
            </a>
          </div>
          <div className="flex mt-[17.5px] pt-[3.5px] flex-wrap gap-[10.5px] max-lg:mt-5 max-lg:pt-1 max-lg:gap-3 2xl:mt-[1.175rem] 2xl:pt-1 2xl:gap-[11.3px]">
            {logos.map((d, i) => <Logo key={i} d={d} styles={Logo_styles[i]} />)}
          </div>
        </div>
        <div className="block min-w-0">
          <h3 className="block text-color-006 font-body text-xs font-bold leading-[1.125rem] tracking-[2.21px] uppercase max-lg:leading-5 max-lg:tracking-[2.52px] max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:tracking-[2.36px]" data-component="heading">
            Explore
          </h3>
          <ul className="block mt-3.5 [list-style-type:none] list-outside max-lg:mt-4 2xl:mt-[0.9375rem]">
            {listRow2Data.map((d, i) => <ListRow2 key={i} d={d} styles={ListRow2_styles[i]} />)}
          </ul>
        </div>
        <div className="block min-w-0">
          <h3 className="block text-color-006 font-body text-xs font-bold leading-[1.125rem] tracking-[2.21px] uppercase max-lg:leading-5 max-lg:tracking-[2.52px] max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:tracking-[2.36px]" data-component="heading">
            Services
          </h3>
          <ul className="block mt-3.5 [list-style-type:none] list-outside max-lg:mt-4 2xl:mt-[0.9375rem]">
            {listRow2Data2.map((d, i) => <ListRow2 key={i} d={d} styles={ListRow2_styles2[i]} />)}
          </ul>
        </div>
        <div className="block min-w-0">
          <h3 className="block text-color-006 font-body text-xs font-bold leading-[1.125rem] tracking-[2.21px] uppercase max-lg:leading-5 max-lg:tracking-[2.52px] max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:tracking-[2.36px]" data-component="heading">
            Legal
          </h3>
          <ul className="block mt-3.5 [list-style-type:none] list-outside max-lg:mt-4 2xl:mt-[0.9375rem]">
            {listRow3Data.map((d, i) => <ListRow3 key={i} d={d} styles={ListRow3_styles[i]} />)}
          </ul>
        </div>
        <div className="block min-w-0">
          <h3 className="block text-color-006 font-body text-xs font-bold leading-[1.125rem] tracking-[2.21px] uppercase max-lg:leading-5 max-lg:tracking-[2.52px] max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:tracking-[2.36px]" data-component="heading">
            Plan Your Journey
          </h3>
          <p className="block mt-3.5 text-muted-foreground text-[0.6875rem] leading-[1.0625rem] max-lg:mt-4 max-lg:text-xs max-lg:leading-[1.25rem] 2xl:mt-[0.9375rem] 2xl:leading-[1.125rem]">
            Let our local mountain specialists craft your perfect Himalayan itinerary.
          </p>
          <a className="h-[2.1875rem] min-h-[2.1875rem] inline-flex mt-3.5 py-[0.55rem] px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-color-001 text-[0.6875rem] font-bold leading-3.5 tracking-[0.53px] uppercase bg-color-006 cursor-pointer max-lg:h-10 max-lg:min-h-10 max-lg:mt-4 max-lg:py-2.5 max-lg:px-5 max-lg:gap-2 max-lg:text-xs max-lg:leading-4 max-lg:tracking-[0.6px] 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:mt-[0.9375rem] 2xl:py-[0.5875rem] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.56px] hover:bg-primary" data-component="button" href="/contact">
            Book a Private Trip
          </a>
          <a className="flex mt-3.5 items-center gap-[0.4375rem] text-muted-foreground text-[0.6875rem] leading-3.5 cursor-pointer max-lg:mt-4 max-lg:gap-2 max-lg:text-xs max-lg:leading-4 2xl:mt-[0.9375rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20would%20like%20to%20plan%20a%20trip." rel="noopener noreferrer" target="_blank">
            <Icon25 />
            WhatsApp for Quick Query
          </a>
        </div>
      </div>
      <div className="border-t border-solid border-t-border flex mt-[3.0625rem] pt-7 flex-col gap-[1.3125rem] max-lg:mt-14 max-lg:pt-8 max-lg:gap-6 2xl:mt-[52.5px] 2xl:pt-7.5 2xl:gap-[22.5px]">
        <div className="flex min-w-0 justify-between items-center gap-3.5 text-left max-lg:flex-col max-lg:gap-4 max-lg:text-center 2xl:gap-[0.9375rem]">
          <p className="block min-w-0 text-[0.6875rem] leading-3.5 max-lg:text-xs max-lg:leading-4 2xl:leading-[0.9375rem]">
            © 2026 Maya Tour Travel and Trekking Agency. All rights reserved. Registered in Himachal Pradesh, India.
          </p>
          <div className="flex min-w-0 flex-wrap justify-end items-center gap-y-[0.4375rem] gap-x-[10.5px] text-[0.5625rem] leading-[0.875rem] max-lg:justify-center max-lg:gap-y-2 max-lg:gap-x-3 max-lg:text-[0.625rem] max-lg:leading-[1rem] 2xl:gap-y-[7.5px] 2xl:gap-x-[11.3px] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem]">
            <a className="block min-w-0 cursor-pointer hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="/terms">
              {"Terms & Conditions"}
            </a>
            <span className="block min-w-0">
              ·
            </span>
            <a className="block min-w-0 cursor-pointer hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="/refund">
              Refund Policy
            </a>
            <span className="block min-w-0">
              ·
            </span>
            <a className="block min-w-0 cursor-pointer hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="/privacy">
              Privacy Policy
            </a>
            <span className="block min-w-0">
              ·
            </span>
            <a className="block min-w-0 cursor-pointer hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="link" href="/contact">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
