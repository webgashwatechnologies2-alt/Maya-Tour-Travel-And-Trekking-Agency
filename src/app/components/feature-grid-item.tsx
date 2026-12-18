export type FeatureGridItemData = {
  variant: string;
  title: string;
  description: string;
  label?: string;
};
/** feature grid item component. */
export default function FeatureGridItem({ d }: { d: FeatureGridItemData }) {
  switch (d.variant) {
    case "unforgettable-himachal-tour-packages":
      return (
        <div className="border border-solid border-accent block min-w-0 p-7 rounded-[10.5px] bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:p-6 max-lg:rounded-xl md:max-lg:p-8 2xl:p-7.5 2xl:rounded-[11.3px] hover:shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_20px_25px_-5px,var(--color-017)_0px_8px_10px_-6px]">
          <h3 className="block mb-3.5 text-color-003 font-bold tracking-[0.7px] uppercase max-lg:mb-4 max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 md:max-lg:tracking-[0.8px] 2xl:mb-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:tracking-[0.75px]" data-component="heading">
            {d.title}
          </h3>
          <p className="block text-muted-foreground text-xs leading-[1.125rem] max-md:leading-[1.25rem] md:max-lg:leading-5 md:max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            {"The state of Himachal Pradesh is vast, featuring lush river valleys, dense pine forests, and high-altitude cold deserts. Our "}
            <strong className="inline font-bold">
              Himachal Tour Packages
            </strong>
            {" are designed to showcase the very best of this diversity. We don't just book hotels; we architect complete mountain journeys. Our local drivers are trained for high-altitude terrain, and our itineraries are paced to prevent altitude sickness while maximizing your time."}
          </p>
        </div>
      );
    case "the-ultimate-spiti-valley-tours":
      return (
        <div className="border border-solid border-accent block min-w-0 p-7 rounded-[10.5px] bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:p-6 max-lg:rounded-xl md:max-lg:p-8 2xl:p-7.5 2xl:rounded-[11.3px] hover:shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_20px_25px_-5px,var(--color-017)_0px_8px_10px_-6px]">
          <h3 className="block mb-3.5 text-color-003 font-bold tracking-[0.7px] uppercase max-lg:mb-4 max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 md:max-lg:tracking-[0.8px] 2xl:mb-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:tracking-[0.75px]" data-component="heading">
            {d.title}
          </h3>
          <p className="block text-muted-foreground text-xs leading-[1.125rem] max-md:leading-[1.25rem] md:max-lg:leading-5 md:max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            {"For the adventurous soul, nothing compares to our "}
            <strong className="inline font-bold">
              Spiti Valley Tours
            </strong>
            {". Known as the \"Middle Land\" between India and Tibet, Spiti is a high-altitude cold desert dotted with ancient Buddhist monasteries. A standard "}
            <strong className="inline font-bold">
              Spiti Valley Tour Package
            </strong>
            {" takes you through the magnificent Kunzum Pass, the azure waters of Chandratal Lake, and the thousand-year-old Key Monastery. Traveling in our specialized 4x4 vehicles ensures you conquer the rugged terrain safely."}
          </p>
        </div>
      );
    case "boutique-shimla-manali-packages":
      return (
        <div className="border border-solid border-accent block min-w-0 p-7 rounded-[10.5px] bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:p-6 max-lg:rounded-xl md:max-lg:p-8 2xl:p-7.5 2xl:rounded-[11.3px]">
          <h3 className="block mb-3.5 text-color-003 font-bold tracking-[0.7px] uppercase max-lg:mb-4 max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 md:max-lg:tracking-[0.8px] 2xl:mb-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:tracking-[0.75px]" data-component="heading">
            {d.title}
          </h3>
          <p className="block text-muted-foreground text-xs leading-[1.125rem] max-md:leading-[1.25rem] md:max-lg:leading-5 md:max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            {"If you prefer colonial heritage and alpine meadows, our "}
            <strong className="inline font-bold">
              Shimla Tour Packages
            </strong>
            {" and "}
            <strong className="inline font-bold">
              Manali Tour Packages
            </strong>
            {" are perfect for you. Shimla offers a walk through British Indian history with its Victorian architecture, while Manali serves as the gateway to the high passes like Rohtang and the engineering marvel, Atal Tunnel. We pair these classic destinations with luxury boutique stays away from the crowded centers."}
          </p>
        </div>
      );
    case "offbeat-escapes-kasol-jibhi":
      return (
        <div className="border border-solid border-accent block min-w-0 p-7 rounded-[10.5px] bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:p-6 max-lg:rounded-xl md:max-lg:p-8 2xl:p-7.5 2xl:rounded-[11.3px]">
          <h3 className="block mb-3.5 text-color-003 font-bold tracking-[0.7px] uppercase max-lg:mb-4 max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 md:max-lg:tracking-[0.8px] 2xl:mb-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:tracking-[0.75px]" data-component="heading">
            {d.title}
          </h3>
          <p className="block text-muted-foreground text-xs leading-[1.125rem] max-md:leading-[1.25rem] md:max-lg:leading-5 md:max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            {"Looking to escape the crowds? Our "}
            <strong className="inline font-bold">
              Kasol Tour Packages
            </strong>
            {" take you deep into the Parvati Valley, famous for its bohemian cafe culture and stunning riverside camps. Alternatively, our "}
            <strong className="inline font-bold">
              Jibhi Tour Packages
            </strong>
            {" offer the magic of staying in authentic wooden treehouses amidst dense cedar forests in the Banjar Valley, complete with hikes to secret waterfalls and the Jalori Pass."}
          </p>
        </div>
      );
    case "trekking-in-himachal-expeditions-trails":
      return (
        <div className="border border-solid border-accent block min-w-0 p-7 rounded-[10.5px] col-start-[span_2] col-end-[span_2] bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:p-6 max-lg:rounded-xl max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:p-8 2xl:p-7.5 2xl:rounded-[11.3px]">
          <h3 className="block mb-3.5 text-color-003 font-bold tracking-[0.7px] uppercase max-lg:mb-4 max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 md:max-lg:tracking-[0.8px] 2xl:mb-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:tracking-[0.75px]" data-component="heading">
            {d.title}
          </h3>
          <p className="block text-muted-foreground text-xs leading-[1.125rem] max-md:leading-[1.25rem] md:max-lg:leading-5 md:max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            <strong className="inline font-bold">
              Trekking in Himachal
            </strong>
            {" is a rite of passage for outdoor enthusiasts. As an authorized trekking operator, we guide you through pristine alpine routes. From beginner-friendly trails like the Triund Trek and Kheerganga Trek to challenging glaciated routes like the Hampta Pass Trek and Bhrigu Lake Trek, our certified mountaineers and Sherpa staff provide unparalleled safety and comfort. Our trekking packages include premium dome tents, -5°C sleeping bags, and nutritious mountain meals."}
          </p>
        </div>
      );
    default:
      return null;
  }
}
