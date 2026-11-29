import { MagicTweet } from "../ui/tweet-card"

const stats = [
  { value: "38", label: "Customers satisfied" },
  { value: "52", label: "Projects done" },
  { value: "60", label: "Designs done" },
]

const makeTweet = ({ id, name, handle, avatar, text, shot }) => ({
  id_str: id,
  text,
  display_text_range: [0, Array.from(text).length],
  user: {
    id_str: `${id}-user`,
    name,
    screen_name: handle,
    profile_image_url_https: avatar,
    verified: true,
    is_blue_verified: true,
  },
  entities: {
    hashtags: [],
    urls: [],
    symbols: [],
    user_mentions: [],
    media: [],
  },
  photos: [{ url: shot, width: 1942, height: 1422 }],
})

const tweets = [
  makeTweet({
    id: "1792100000000000001",
    name: "Dan Whitcombe",
    handle: "whitcombeplumb",
    avatar: "/testimonials/avatar-dan.svg",
    text: "Site went live six weeks ago. The phone hasn't stopped since. Should've done it two years ago.",
    shot: "/hero-neeche/Screenshot%202026-11-29%20131501.png",
  }),
  makeTweet({
    id: "1792100000000000002",
    name: "Marcus Bell",
    handle: "bellelectrical",
    avatar: "/testimonials/avatar-marcus.svg",
    text: "Been live a month. 19 enquiries and 6 jobs booked. The old site gave me two a month.",
    shot: "/hero-neeche/Screenshot%202026-11-29%20131608.png",
  }),
]

export default function TestimonialsSection() {
  return (
    <section className="relative w-full border-b border-base-c bg-black py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)] lg:gap-14">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-text-content sm:text-4xl">
              What clients say
            </h2>
            <div className="mt-8 grid grid-cols-1 justify-items-start gap-5 sm:grid-cols-2">
              {tweets.map((tweet) => (
                <MagicTweet key={tweet.id_str} tweet={tweet} logo="x" />
              ))}
            </div>
          </div>

          <div className="lg:border-l lg:border-base-c lg:pl-10">
            <dl className="flex h-full flex-col justify-center border-t border-base-c">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline gap-3 border-b border-base-c py-4 sm:py-5"
                >
                  <dt className="shrink-0 font-mono text-[13px] text-text-content/60">
                    {stat.label}
                  </dt>
                  <span
                    aria-hidden="true"
                    className="mb-2 flex-1 border-b border-dotted border-text-content/30"
                  />
                  <dd className="shrink-0 font-heading text-5xl font-semibold leading-none tracking-tight tabular-nums text-text-content sm:text-6xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
