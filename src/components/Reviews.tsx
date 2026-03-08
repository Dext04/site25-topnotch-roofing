import { Star } from "lucide-react";

const reviews = [
  {
    name: "David K.",
    location: "West Bridgford",
    text: "Had a leak coming through the bedroom ceiling after the storms. Top Notch came out the same day, found the problem straight away, and had it sorted within 24 hours. Brilliant service.",
    rating: 5,
    initials: "DK",
  },
  {
    name: "Michelle R.",
    location: "Arnold",
    text: "We needed a full re-roof on our 1930s semi. They were professional from start to finish \u2014 fair price, quality work, and they left the place spotless. Really pleased.",
    rating: 5,
    initials: "MR",
  },
  {
    name: "Gary P.",
    location: "Beeston",
    text: "Used them for a flat roof on our garage extension. GRP fibreglass finish looks excellent and they guaranteed the work. Would definitely recommend to anyone in Nottingham.",
    rating: 5,
    initials: "GP",
  },
  {
    name: "Claire S.",
    location: "Carlton",
    text: "Very professional outfit. Replaced all our guttering and fascias, arrived on time, got on with the job without any fuss. Good value for money too.",
    rating: 5,
    initials: "CS",
  },
  {
    name: "John T.",
    location: "Mapperley",
    text: "Called about a crumbling chimney stack. They came round, gave us honest advice, repointed the whole thing and replaced the flashing. Top job, really neat work.",
    rating: 4,
    initials: "JT",
  },
  {
    name: "Angela W.",
    location: "Nottingham",
    text: "Third time using Top Notch now. This time for some ridge tiles and a small repair. Always reliable, always do a proper job. Can\u2019t fault them.",
    rating: 5,
    initials: "AW",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[3px] bg-copper-500 rounded-full" />
              <span className="text-copper-500 font-bold text-sm uppercase tracking-wider">Testimonials</span>
            </div>
            <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-navy-900">
              What Our Customers Say
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-navy-900 rounded-2xl px-6 py-4">
            <div className="flex -space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <div>
              <span className="text-white font-bold text-lg">4.8</span>
              <span className="text-steel-400 text-sm ml-1">/ 5 average</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-steel-50 hover:bg-white rounded-2xl p-7 border border-steel-100 hover:border-copper-200 hover:shadow-xl hover:shadow-steel-100/50 transition-all duration-300 group"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < r.rating ? "text-amber-400 fill-amber-400" : "text-steel-200 fill-steel-200"}`}
                  />
                ))}
              </div>
              <p className="text-steel-700 leading-relaxed mb-6 text-[14px]">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-5 border-t border-steel-100 group-hover:border-copper-100 transition-colors">
                <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center text-white text-xs font-bold">
                  {r.initials}
                </div>
                <div>
                  <p className="font-bold text-navy-900 text-sm">{r.name}</p>
                  <p className="text-steel-500 text-xs">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
