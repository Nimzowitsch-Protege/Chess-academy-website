import './Lessons.css';

const Lessons = () => {
  return (
    <div className="lessons">
      <section className="lessons-content">
        <h1>Lessons</h1>
        <p>I offer structured chess lessons tailored to every level:</p>
        <ul>
          <li>♟ <strong>Beginner Basics:</strong> Learn the rules, piece movement, and board setup.</li>
          <li>♞ <strong>Intermediate Strategy:</strong> Master openings, tactics, and defensive play.</li>
          <li>♛ <strong>Advanced Play:</strong> Dive into endgames, tournament prep, and game analysis.</li>
        </ul>
        <p>Lessons are available online or in-person. You can choose between group sessions or private coaching.</p>
        <a href="/contact" className="lesson-button">Book a Lesson</a>
      </section>
    </div>
  );
};

export default Lessons;