import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import DittoMotion from "./ditto/DittoMotion";
import HeroBanner from "./components/hero-banner";
import LatestTicker from "./components/latest-ticker";
import TravelDeals from "./components/travel-deals";
import FeaturedTrekCollection from "./components/featured-trek-collection";
import ScrollHeader from "./components/scroll-header";
import SiteHeader from "./components/site-header";
import CardGridSection from "./sections/card-grid-section";
import LogoCloudSection from "./sections/logo-cloud-section";
import FeatureGridSection from "./sections/feature-grid-section";
import FeatureGridSection2 from "./sections/feature-grid-section2";
import FeatureGridSection3 from "./sections/feature-grid-section3";
import FeatureGridSection4 from "./sections/feature-grid-section4";
import WfaCertificationSection from "./sections/wfa-certification-section";
import ExploreSection from "./sections/explore-section";
import Icon9 from "./svgs/svg-icon9";
import HimachalAtlas from "./components/himachal-atlas";
import ClientTestimonials from "./components/client-testimonials";
import MediaTile3 from "./components/media-tile3";
import Icon21 from "./svgs/svg-icon21";
import Icon27 from "./svgs/svg-icon27";
import { MediaTile3_styles } from "./_styles";
const MediaLink_data = [
  {
    kind: "link",
    href: "/treks",
    icon: _jsxs(_Fragment, {
      children: [
        _jsx("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }),
        _jsx("path", {
          d: "M12 16v-4"
        }),
        _jsx("path", {
          d: "M12 8h.01"
        })
      ]
    }),
    label: "Small Group Sizes",
    label2: "Maximum 12 trekkers per batch for an intimate experience"
  },
  {
    kind: "link",
    href: "/about",
    kind2: "icon",
    icon: _jsxs(_Fragment, {
      children: [
        _jsx("path", {
          d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
        }),
        _jsx("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        })
      ]
    }),
    label: "100% Local Himalayan Guides",
    label2: "Authentic stories and unmatched safety on every trail"
  },
  {
    kind: "link",
    href: "/contact",
    kind2: "icon",
    icon: _jsxs(_Fragment, {
      children: [
        _jsx("path", {
          d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
        }),
        _jsx("path", {
          d: "M15 5.764v15"
        }),
        _jsx("path", {
          d: "M9 3.236v15"
        })
      ]
    }),
    label: "Tailor-Made Expeditions",
    label2: "Custom itineraries designed specifically for your group"
  },
  {
    href: "/about",
    icon: _jsxs(_Fragment, {
      children: [
        _jsx("path", {
          d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
        }),
        _jsx("path", {
          d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
        })
      ]
    }),
    label: "Sustainable Trekking",
    label2: "Leave No Trace certified operations across all our camps"
  },
  {
    href: "/treks",
    icon: _jsxs(_Fragment, {
      children: [
        _jsx("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }),
        _jsx("path", {
          d: "M12 16v-4"
        }),
        _jsx("path", {
          d: "M12 8h.01"
        })
      ]
    }),
    label: "Small Group Sizes",
    label2: "Maximum 12 trekkers per batch for an intimate experience"
  }
];
const NavLink_data = [
  {
    href: "/",
    label: "Home"
  },
  {
    href: "/about",
    label: "About Us"
  },
  {
    href: "/treks",
    label: "Himachal Treks"
  },
  {
    href: "/gallery",
    label: "Gallery"
  },
  {
    href: "/contact",
    label: "Contact"
  }
];
const MediaCard3_data = [
  {
    href: "/contact",
    description: "6D/5N",
    title: "Himachal Heritage & Snow",
    label: "₹ 18,999",
    imgSrc: "/assets/cloned/images/shimlasnow.webp",
    alt: "Snow-covered peaks above a Himalayan mountain town",
    location: "Shimla & Manali",
    summary: "Explore Himachal's classic hill towns, mountain roads, and snow-dusted escapes.",
    category: "shimla-manali" as const,
    categoryLabel: "Hill Escape"
  },
  {
    href: "/contact",
    description: "10D/9N",
    title: "The Spiti Valley Loop",
    label: "₹48,799",
    imgSrc: "/assets/cloned/images/sptvalley.webp",
    alt: "High-altitude Himalayan lake surrounded by mountain peaks",
    location: "Spiti Valley",
    summary: "Follow a signature circuit through high passes, ancient monasteries, and Chandratal Lake.",
    category: "spiti" as const,
    categoryLabel: "Spiti Circuit"
  },
  {
    href: "/contact",
    description: "7D/6N",
    title: "Spiti Valley Road Trip from Manali",
    label: "₹32,999",
    imgSrc: "/assets/cloned/images/spiti-valleyroadtrip.webp",
    alt: "Trekking through a wide Himalayan valley",
    location: "Manali to Spiti",
    summary: "Travel from Manali into Spiti across high passes, remote villages, and open mountain landscapes.",
    category: "spiti" as const,
    categoryLabel: "Road Trip"
  },
  {
    href: "/contact",
    description: "7D/6N",
    title: "Chamba & Kangra Odyssey",
    label: "₹ 24,999",
    imgSrc: "/assets/cloned/images/chamba-valley.webp",
    alt: "Mountain trail winding through the Himalayas",
    location: "Chamba & Kangra",
    summary: "Discover ancient temples, quiet valleys, and alpine scenery across Chamba and Kangra.",
    category: "chamba-kangra" as const,
    categoryLabel: "Valley & Heritage"
  }
];
const MediaTile3_data = [
  {
    label: "What is Maya Tour Travel and Trekking Agency?",
    answer: "Maya Tour Travel and Trekking Agency is based in Shimla and offers curated Himachal tours, trekking experiences, and holiday packages."
  },
  {
    label: "What destinations does Maya Tour Travel cover?",
    answer: "Explore trips in destinations including Shimla, Manali, and Spiti Valley. Contact the team to discuss your preferred route and travel dates."
  },
  {
    label: "Does Maya Tour Travel offer honeymoon packages?",
    answer: "Yes. The site features curated honeymoon itineraries, including trips to Manali, Solang, Tirthan Valley, and Shimla-Kufri."
  },
  {
    label: "Does Maya Tour Travel organize corporate and college trips?",
    answer: "Share your group size, dates, and trip requirements with the team to discuss a suitable itinerary for your organization or college."
  },
  {
    label: "How can I contact Maya Tour Travel?",
    answer: "Visit the Contact Us page and share your travel dates, destination, and group size so the team can help plan your trip."
  }
];
export default function Page() {
  return _jsxs(_Fragment, {
    children: [
      _jsx("div", {
        className: "min-h-screen block isolate overflow-x-clip",
        id: "root",
        children: _jsxs("div", {
          className: "min-h-screen flex flex-col bg-background grid-cols-1",
          children: [
            _jsx(ScrollHeader, {}),
            _jsx(SiteHeader, {}),
            _jsx("main", {
              id: "main-content",
              tabIndex: -1,
              className: "block relative z-10 min-w-0 grow",
              children: _jsxs("div", {
                className: "min-h-screen block relative max-w-full overflow-x-clip bg-background",
                children: [
                  _jsx(HeroBanner, {}),
                  _jsx(LatestTicker, {}),
                  _jsx(TravelDeals, {}),
                  _jsx("div", {
                    className: "block",
                    children: _jsx("section", {
                      className: "block p-7 overflow-hidden bg-background max-md:py-6 max-md:px-4 md:max-lg:py-8 md:max-lg:px-6 2xl:p-7.5",
                      children: _jsxs("div", {
                        className: "block max-w-400 px-[1.3125rem] mx-auto max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]",
                        children: [
                          _jsxs("div", {
                            className: "mb-10 flex flex-col gap-5 text-left sm:mb-12 xl:flex-row xl:items-end xl:justify-between",
                            children: [
                              _jsxs("div", {
                                className: "block min-w-0 max-w-3xl",
                                children: [
                                  _jsx("span", {
                                    className: "mb-3.5 block text-primary text-[0.625rem] font-bold leading-[0.9375rem] tracking-[1.4px] uppercase",
                                    children: "Explore Himachal"
                                  }),
                                  _jsxs("h2", {
                                    className: "mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl",
                                    "data-component": "heading",
                                    children: [
                                      "12 Districts. Infinite Altitudes. ",
                                    ]
                                  }),
                                  _jsx("p", {
                                    className: "mt-4 block max-w-2xl text-left text-muted-foreground leading-7",
                                    children: "Himachal is a collection of 12 distinct worlds. Select a district on the map to explore five famous places, local highlights, and practical travel tips."
                                  })
                                ]
                              }),
                              _jsxs("a", {
                                className: "inline-flex min-w-0 shrink-0 self-end items-center gap-2 rounded-xl bg-[#BD8732] px-5 py-3 text-white text-[0.6875rem] font-bold leading-4 tracking-[1.05px] uppercase cursor-pointer transition-colors hover:bg-[#BD8732] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD8732] xl:self-auto",
                                "data-component": "link",
                                href: "/treks",
                                children: [
                                  "Explore all treks",
                                  _jsx(Icon9, {})
                                ]
                              })
                            ]
                          }),
                          _jsxs("div", {
                            className: "block relative w-full overflow-hidden rounded-[28px] border border-[#e3ebe6] bg-white p-3 shadow-[0_24px_70px_rgba(16,45,34,0.09)] sm:p-4 lg:p-6 2xl:rounded-[30px] 2xl:p-7",
                            children: [
                              _jsx(HimachalAtlas, {})
                            ]
                          })
                        ]
                      })
                    })
                  }),
                  _jsx(CardGridSection, {
                    tours: MediaCard3_data
                  }),
                  _jsx(LogoCloudSection, {}),
                  _jsx(FeatureGridSection, {}),
                  _jsx(FeatureGridSection2, {}),
                  _jsx(FeatureGridSection3, {}),
                  _jsx(FeaturedTrekCollection, {}),
                  _jsx(FeatureGridSection4, {}),
                  _jsx(WfaCertificationSection, {}),
                  _jsx("section", {
                    className: "block pt-[1.3125rem] pb-10.5 px-7 max-md:pt-4 max-lg:pb-12 max-md:px-4 md:max-lg:pt-6 md:max-lg:px-6 2xl:pt-[22.5px] 2xl:pb-[2.8125rem] 2xl:px-7.5",
                    children: _jsx("div", {
                      className: "block max-w-400 px-[1.3125rem] mx-auto max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]",
                      children: _jsxs("div", {
                        className: "border border-solid border-accent grid p-[2.1875rem] rounded-[10.5px] items-center gap-[1.3125rem] overflow-hidden bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] grid-cols-[1fr_auto] max-md:p-6 max-lg:rounded-xl max-lg:gap-6 max-md:grid-cols-1 max-md:[align-items:initial] md:max-lg:p-10 2xl:p-[37.5px] 2xl:rounded-[11.3px] 2xl:gap-[22.5px]",
                        children: [
                          _jsxs("div", {
                            className: "block min-w-0 max-w-[36.75rem] max-lg:max-w-2xl 2xl:max-w-[39.375rem]",
                            children: [
                              _jsx("p", {
                                className: "block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]",
                                children: "Ready to start your journey?"
                              }),
                              _jsxs("h2", {
                                className: "block text-color-003 font-body text-[2.625rem] font-semibold leading-10.5 max-md:text-4xl max-md:leading-10 md:max-lg:text-5xl md:max-lg:leading-12 2xl:text-[2.8125rem] 2xl:leading-[2.8125rem]",
                                "data-component": "heading",
                                children: [
                                  "Design your dream ",
                                  _jsx("br", {
                                    className: "block max-md:hidden"
                                  }),
                                  " Himachal landscape."
                                ]
                              }),
                              _jsx("p", {
                                className: "block mt-3.5 leading-[1.4375rem] max-lg:mt-4 max-lg:text-base max-lg:leading-6.5 2xl:mt-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.5rem]",
                                children: "Tell us your dates and comfort level. We will convert it into a practical plan with route order and guide support."
                              })
                            ]
                          }),
                          _jsxs("a", {
                            style: {
                              backgroundColor: "#C9A84C"
                            },
                            className: "h-11.5 min-h-[2.1875rem] flex min-w-0 py-3.5 px-7 rounded-full justify-center items-center gap-[0.4375rem] text-color-001 text-xs font-bold leading-[1.125rem] tracking-[1.23px] uppercase bg-color-006 shadow-[var(--clr-1)_0px_0px_0px_0pxvar(--clr-1)_0px_0px_0px_0px,var(--color-006)_0px_20px_25px_-5px,var(--color-006)_0px_8px_10px_-6px] cursor-pointer max-lg:h-13 max-lg:min-h-10 max-lg:py-4 max-lg:px-8 max-lg:gap-2 max-lg:leading-5 max-lg:tracking-[1.4px] max-lg:[font-size:inherit] 2xl:h-[3.05rem] 2xl:min-h-[37.5px] 2xl:py-[0.9375rem] 2xl:px-7.5 2xl:gap-[7.5px] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:tracking-[1.31px] hover:bg-primary",
                            "data-component": "button",
                            href: "/contact",
                            children: [
                              _jsx(Icon21, {}),
                              "Build My Trip"
                            ]
                          })
                        ]
                      })
                    })
                  })
                ]
              })
            }),
            _jsx("section", {
              className: "border-t border-solid border-t-border block py-[1.3125rem] px-7 bg-surface-3 max-md:p-4 md:max-lg:p-6 2xl:py-[22.5px] 2xl:px-7.5",
              children: _jsx("div", {
                className: "mt-10 mb-10 block max-w-400 px-[1.3125rem] mx-auto max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]",
                children: _jsxs("div", {
                  className: "grid items-start gap-14 grid-cols-3 max-lg:gap-10 max-lg:grid-cols-1 2xl:gap-15",
                  children: [
                    _jsxs("div", {
                      className: "h-[14.375rem] block sticky top-28 min-w-0 col-start-[span_1] col-end-[span_1] text-left max-md:h-[277.9px] max-lg:text-center max-lg:static max-lg:top-auto max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:h-[190.9px] 2xl:h-[12.5875rem] 2xl:top-30",
                      children: [
                        _jsx("span", {
                          className: "block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]",
                          children: "Common Enquiries"
                        }),
                        _jsx("h2", {
                          className: "block text-color-003 font-body text-[2.625rem] font-semibold leading-10.5 max-md:text-4xl max-md:leading-[2.8125rem] md:max-lg:text-5xl md:max-lg:leading-12 2xl:text-[2.8125rem] 2xl:leading-[2.8125rem]",
                          "data-component": "heading",
                          children: "Honest Answers to Real Travel Questions"
                        }),
                        _jsx("p", {
                          className: "block mt-3.5 max-lg:mt-4 max-lg:text-base max-lg:leading-6 2xl:mt-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem]",
                          children: "We answer the questions that actually matter before you pack your bags — altitude, safety, permits, customization, and local guide credentials."
                        })
                      ]
                    }),
                    _jsx("div", {
                      className: "block min-w-0 col-start-[span_2] col-end-[span_2] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]",
                      children: MediaTile3_data.map((d, i) => _jsx(MediaTile3, {
                        d: d,
                        styles: MediaTile3_styles[i]
                      }, i))
                    })
                  ]
                })
              })
            }),
            _jsx(ClientTestimonials, {}),
            _jsx("footer", {
              style: {
                backgroundColor: "#FFFAF2"
              },
              className: "border-t border-solid border-t-border block relative min-w-0 rounded-tl-[140px] rounded-tr-[140px] text-color-003 bg-surface-3 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_-10px_30px_-15px] max-md:rounded-tl-[96px] max-md:rounded-tr-[96px] md:max-lg:rounded-tl-[160px] md:max-lg:rounded-tr-[160px] 2xl:rounded-tl-[150px] 2xl:rounded-tr-[150px]",
              children: _jsx(ExploreSection, {})
            }),
            _jsx("a", {
              className: "flex fixed right-[1.3125rem] bottom-[1.3125rem] z-50 min-w-0 rounded-full justify-center items-center text-color-001 bg-clr-31 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_10px_15px_-3px,var(--color-017)_0px_4px_6px_-4px] cursor-pointer h-[3.0625rem] w-[3.0625rem] max-lg:right-4 max-lg:bottom-24 max-lg:h-14 max-lg:w-14 2xl:right-[22.5px] 2xl:bottom-[22.5px] 2xl:h-[52.5px] 2xl:w-[52.5px] hover:bg-clr-61 focus:shadow-[var(--color-001)_0px_0px_0px_0px,var(--clr-97)_0px_0px_0px_4px,var(--color-017)_0px_10px_15px_-3px,var(--color-017)_0px_4px_6px_-4px] focus:outline-clr-1 focus:[outline-style:solid] focus:outline-2",
              "data-component": "link",
              "aria-label": "Chat on WhatsApp",
              href: "https://wa.me/919805607017?text=Hi%20Maya%20Tour%20Travel%2C%20I%27m%20interested%20in%20booking%20a%20mountain%20journey.",
              rel: "noopener noreferrer",
              target: "_blank",
              children: _jsx(Icon27, {})
            })
          ]
        })
      }),
      " ",
      _jsx(DittoMotion, {
        spec: {
          "waapi": [],
          "rotators": [],
          "reveals": [],
          "marquees": [
            {
              "anchor": "motion-div",
              "pxPerSec": -18,
              "periodPx": 2133
            }
          ]
        }
      })
    ]
  });
}
