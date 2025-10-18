import './About.css';
import thochukwuphoto from '../../assets/thochukwu.jpg';



const About = () => {
  return (
    <div
      className="about"
      style={{
        // The path is now a simple string pointing to the public folder
        backgroundImage: `url("/chess-motion.gif")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="overlay"></div>
      <section className="about-content">
        <h1>About Me</h1>

        <img
          src={thochukwuphoto}
          alt="A photo of Thochukwu Orjinweke"
          className="profile-photo"
        />

        <p>
          I'm Thochukwu Orjinweke, Igbo from Enugu state. I started playing chess when I was in the university. My best chess book is "My System" by Aron Nimzowitsch. I'm a passionate chess coach with 3 years of experience helping players sharpen their minds and elevate their game.
        </p>
      </section>
    </div>
  );
};

export default About;