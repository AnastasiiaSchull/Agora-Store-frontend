import "../../styles/main.css"; 

export function Hero() {
  return (
    <section className="hero">
      {/* левая стрелка */}
      <img src="/icons/arrow-left.svg" alt="Previous" className="hero-arrow left" />

      {/* правая */}
      <img src="/icons/arrow-right.svg" alt="Next" className="hero-arrow right" />
    </section>
  );
}
