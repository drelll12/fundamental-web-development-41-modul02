import heroImg from '../../assets/foto.png';

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="container">
        <div className="profile-header">
          <h2 className="profile-heading">PROFILE</h2>
          <p className="profile-tagline">
            I'm a creative multitasking developer
          </p>
        </div>

        <div className="profile-three-col">
          <div className="profile-about">
            <h3>About me</h3>
            <p>
              I am an allround web developer. I am a senior programmer with good
              knowledge of front-end techniques. Vitae sapien pellentesque
              habitant morbi tristique senectus et. Aenean sed adipiscing diam
              donec adipiscing tristique risus.
            </p>
            <p className="credit-link">
              Image by <a href="#freepik">Freepik</a>
            </p>
          </div>

          <div className="profile-avatar-wrap">
            <div className="profile-avatar-circle">
              <img
                src={heroImg}
                alt="Foto profil di bagian Profile"
                className="profile-avatar-img"
              />
            </div>
          </div>

          <div className="profile-details">
            <h3>Details</h3>
            <div className="detail-item">
              <strong>Name:</strong>
              <span>Muhammad Darel Zuhayr</span>
            </div>
            <div className="detail-item">
              <strong>Age:</strong>
              <span>18 years</span>
            </div>
            <div className="detail-item">
              <strong>Location:</strong>
              <span>Cisauk, Banten, Indonesia</span>
            </div>

            <div className="social-row">
              <a href="#facebook" aria-label="Facebook">
                f
              </a>
              <a href="#twitter" aria-label="Twitter">
                t
              </a>
              <a href="#instagram" aria-label="Instagram">
                ◎
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}