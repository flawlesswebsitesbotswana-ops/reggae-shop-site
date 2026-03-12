export default function Home() {
  const categories = [
    {
      title: "Clothing",
      description:
        "Urban reggae-inspired fashion with bold streetwear energy and culture-first style.",
    },
    {
      title: "Jewelry",
      description:
        "Statement pieces and accessories that complete the look and reflect the reggae lifestyle.",
    },
    {
      title: "Smoking Items",
      description:
        "A curated range of smoking accessories for customers who want quality and character.",
    },
    {
      title: "Books",
      description:
        "Titles that connect customers to roots, culture, history, and conscious living.",
    },
    {
      title: "Music",
      description:
        "Reggae sounds and culture-driven music selections for true lovers of the genre.",
    },
    {
      title: "Organic Products",
      description:
        "Natural products that align with a grounded, healthy, and conscious lifestyle.",
    },
  ];

  const highlights = [
    "Urban reggae culture",
    "Quality lifestyle products",
    "Bold street style",
    "Culture-driven shopping experience",
    "Clothing, music, books and more",
    "Rooted in identity and expression",
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.24),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(250,204,21,0.18),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(239,68,68,0.18),_transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <nav className="mb-16 flex items-center justify-between">
            <div>
              <p className="text-2xl font-black tracking-tight text-[#facc15]">
                The Reggae Shop
              </p>
              <p className="text-sm uppercase tracking-[0.25em] text-white/70">
                It&apos;s a Kulture Ting.
              </p>
            </div>
            <a
              href="#about"
              className="rounded-2xl border border-[#22c55e]/40 bg-[#22c55e]/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#22c55e] hover:text-black"
            >
              Explore
            </a>
          </nav>

          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-1 text-sm font-semibold text-[#facc15]">
                Urban reggae store
              </div>
              <h1 className="mt-6 text-5xl font-black leading-none md:text-7xl">
                Culture. Style.{" "}
                <span className="text-[#ef4444]">Lifestyle.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                The Reggae Shop is an urban reggae store offering a wide variety
                of quality items, from clothing and jewelry to smoking items,
                books, music, and organic products.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/65">
                Built around expression, roots, and authenticity, this is more
                than a store. It is a cultural space for people who live the
                vibe, wear the message, and respect the lifestyle.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#categories"
                  className="rounded-2xl bg-[#ef4444] px-5 py-3 font-bold text-white transition hover:-translate-y-0.5"
                >
                  View Categories
                </a>
                <a
                  href="#story"
                  className="rounded-2xl border border-white/20 px-5 py-3 font-bold text-white transition hover:bg-white hover:text-black"
                >
                  Our Story
                </a>
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-[28px] border-4 border-[#22c55e] bg-[#111111]/80 p-8 shadow-2xl">
                <div className="rounded-[24px] border-4 border-[#facc15] bg-[#ef4444] p-8 text-center shadow-inner">
                  <p className="text-2xl font-black tracking-tight text-[#1f2937] md:text-4xl">
                    The Reggae Shop
                  </p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.3em] text-[#1f2937]">
                    It&apos;s a Kulture Ting.
                  </p>
                </div>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-[#22c55e]">
                  Shop Identity
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-medium text-white/85"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#22c55e]">
              About
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              More than a shop
            </h2>
            <p className="mt-4 text-base leading-8 text-white/75">
              The Reggae Shop brings together fashion, music, lifestyle items,
              and cultural expression in one space. The brand reflects the
              energy of reggae culture through products that are bold,
              conscious, creative, and rooted in identity.
            </p>
          </div>
          <div className="rounded-[28px] border border-[#ef4444]/30 bg-[#ef4444]/10 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#facc15]">
              Tagline
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              It&apos;s a Kulture Ting.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/80">
              The phrase captures the heart of the brand: reggae is not only
              music or style, it is culture, expression, community, and a way of
              life.
            </p>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#22c55e]">
            Categories
          </p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            What you&apos;ll find in store
          </h2>
          <p className="mt-4 text-base leading-8 text-white/70">
            A carefully selected mix of fashion, accessories, reading, music,
            and lifestyle products for customers who connect with reggae culture
            and urban expression.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.title}
              className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 shadow-lg"
            >
              <div className="mb-4 h-2 w-20 rounded-full bg-gradient-to-r from-[#22c55e] via-[#facc15] to-[#ef4444]" />
              <h3 className="text-2xl font-black">{category.title}</h3>
              <p className="mt-3 leading-7 text-white/70">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="story" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#22c55e]">
                Brand Story
              </p>
              <h2 className="mt-4 text-3xl font-black md:text-5xl">
                A store with rhythm and identity
              </h2>
            </div>
            <div>
              <p className="text-base leading-8 text-white/75">
                The visual identity draws from the classic reggae palette of
                green, yellow, and red, paired with a heavy black outline for a
                bold, unmistakable presence. The result is a brand that feels
                expressive, grounded, and instantly recognizable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="rounded-[32px] border border-[#22c55e]/20 bg-gradient-to-br from-[#22c55e]/10 via-[#facc15]/10 to-[#ef4444]/10 p-10 text-center shadow-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#facc15]">
            The Reggae Shop
          </p>
          <h2 className="mt-4 text-4xl font-black md:text-6xl">
            It&apos;s a Kulture Ting.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/80">
            An urban reggae store for people who appreciate quality products,
            bold style, and authentic cultural expression.
          </p>
        </div>
      </section>
    </div>
  );
}