const reviews = [
  {
    name: "Ashwani Kumar",
    initials: "AK",
    color: "bg-[#9b5de5]",
    text: "Excellent service and a wonderful travel experience. Everything was well organised, and the staff were helpful and professional. Highly recommended.",
  },
  {
    name: "Aniruddha Bhoir",
    initials: "AB",
    color: "bg-[#168449]",
    text: "The stay was comfortable, with good facilities and food. The team organised the trip with care and made the journey easy.",
  },
  {
    name: "Hema Thakur",
    initials: "HT",
    color: "bg-[#bd5b08]",
    text: "A very good experience. The hotel, cab and driver services were excellent, and everything was well managed and comfortable.",
  },
  {
    name: "Mayank Hista",
    initials: "MH",
    color: "bg-[#0d4244]",
    text: "A beautiful experience with a supportive team. They showed us so many wonderful places and made the trip joyful.",
  },
  {
    name: "Rajat Gaikwad",
    initials: "RG",
    color: "bg-[#cf4014]",
    text: "It was a nice experience overall. The team completed the tour smoothly and provided proper guidance.",
  },
  {
    name: "Sanjay Adhao",
    initials: "SA",
    color: "bg-[#168093]",
    text: "Great cab and hotel arrangements, with thoughtful support while planning our Shimla and Manali trip.",
  },
  {
    name: "Bimla Devi",
    initials: "BD",
    color: "bg-[#7838e8]",
    text: "A wonderful travel experience. From the hotel stay and food to the service, everything was comfortable and well organised.",
  },
  {
    name: "Manish Garg",
    initials: "MG",
    color: "bg-[#168449]",
    text: "The hotel was comfortable, the food was delicious, and the service was excellent. Truly enjoyed the trip.",
  },
  {
    name: "Payal Pal",
    initials: "PP",
    color: "bg-[#bd5b08]",
    text: "Helpful staff, good food, a nice hotel stay and a great cab driver made this a memorable experience.",
  },
];

export default function ClientTestimonials() {
  return (
    <section
      aria-labelledby="client-testimonials-heading"
      className="overflow-hidden bg-[#f5f7f7] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-7 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c4471a]">
              Loved by our travellers
            </p>
            <h2
              id="client-testimonials-heading"
              className="mt-2 text-2xl font-bold leading-tight text-[#181818] sm:text-3xl lg:text-4xl"
            >
              Straight from our Google reviews
            </h2>
          </div>
          <a
            href="https://www.google.com/search?q=Maya+Tour+Travel+Shimla+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit max-w-full items-center gap-3 rounded-2xl border border-[#e1e7e9] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition hover:border-[#cbd5e1]"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-lg font-bold text-[#4285f4]"
            >
              G
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-lg font-bold leading-5 text-[#171717]">
                4.9
                <span
                  aria-label="5 out of 5 stars"
                  className="text-sm tracking-[0.08em] text-[#f6a800]"
                >
                  ★★★★★
                </span>
              </span>
              <span className="mt-0.5 block text-xs text-[#737b89]">
                Google rating ·{" "}
                <span className="font-semibold text-[#c4471a]">
                  Read all on Google →
                </span>
              </span>
            </span>
          </a>
        </div>

        <div
          aria-label="Client testimonials"
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:-mx-7 sm:px-7 lg:-mx-8 lg:px-8"
          role="list"
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              className="min-h-[218px] w-[calc(100vw-2rem)] max-w-[22rem] shrink-0 snap-start rounded-[1.25rem] border border-[#e2e8eb] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-6"
              role="listitem"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${review.color}`}
                >
                  {review.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#202124]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#7b8491]">Google review</p>
                </div>
                <span
                  aria-label="5 out of 5 stars"
                  className="shrink-0 text-xs tracking-[0.06em] text-[#f6a800]"
                >
                  ★★★★★
                </span>
              </div>
              <p className="mt-4 text-sm leading-[1.55] text-[#586170]">
                {review.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
