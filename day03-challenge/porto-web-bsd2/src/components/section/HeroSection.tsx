import heroImg from '../../assets/foto.png';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-media">
          <img
            src={heroImg}
            alt="Foto profil di bagian hero"
            className="hero-image"
          />
        </div>

        <div className="hero-content">
          <div className="hero-badge-wrap">
            <span className="hero-badge">HELLO!</span>
          </div>
          <h1 className="hero-title">
            I'm Darel Zuhayr,<br></br>
             a web Designer.
          </h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>
          <a href="#profile" className="btn btn-outline">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}
