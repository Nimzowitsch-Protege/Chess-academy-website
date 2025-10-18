import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* This img tag points directly to your public folder */}
      <img
        src="/chess-motion.gif"
        alt="Animated chess game background"
        className="background-gif"
      />

      <div className="overlay"></div>

      <section className="hero">
        <h1>Welcome to Thochukwu Orjinweke's Chess Academy</h1>
        <p>
          Learn the game of chess. Sharpen your mind. Train with a passionate coach who brings years of experience and a deep love for the game.
        </p>
        <a href="/contact" className="cta-button">Book a Lesson</a>
      </section>
    </div>
  );
};

export default Home;