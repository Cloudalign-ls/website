type Props = {
  title: string;
  subtitle: string;
};

export default function PageHero({
  title,
  subtitle,
}: Props) {
  return (
    <section
      className="
        relative
        h-[40vh]
        flex
        items-center
        bg-cover
        bg-center
      "
      style={{
        backgroundImage:
          "url('/images/hero/hero-main.png')",
      }}
    >

      <div className="absolute inset-0 bg-black/70" />

      <div className="container-custom relative z-10">

        <h1 className="text-white text-5xl font-bold mb-4">
          {title}
        </h1>

        <p className="text-slate-300 text-lg max-w-2xl">
          {subtitle}
        </p>

      </div>

    </section>
  );
}