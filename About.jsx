import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="about-page">
        <h1>About GameZone</h1>

        <p>
          Welcome to GameZone, your ultimate destination for gaming products.
          We provide high-quality gaming laptops, consoles, keyboards,
          headsets, mice, and accessories for gamers of all levels.
        </p>

        <p>
          Our mission is to help gamers achieve the best gaming experience with
          premium products at affordable prices.
        </p>

        <p>
          Whether you're a casual gamer or an esports enthusiast, GameZone has
          everything you need to level up your setup.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default About;