import './App.css'

const skills = [
  {
    title: 'Design and Development',
    description:
      'I started to learn code when I was 16 because I wanted to make my own video games. Over time, I have gained a wealth of experience.',
    image: '/images/computer.png',
    imageClass: 'compute',
  },
  {
    title: 'Hot Wings',
    description:
      'Luka Modrić is a Croatian professional footballer who plays as a midfielder for Real Madrid and captains the Croatia national team.',
    image: '/images/chillies.png',
    imageClass: 'chill',
  },
]

function App() {
  return (
    <>
      <div className="top">
        <img className="top-cloud" src="/images/cloud.png" alt="cloud" />
        <h1>I'm KROOS</h1>
        <h2>A web developer</h2>
        <img className="bottom-cloud" src="/images/cloud.png" alt="cloud" />
        <img className="mountain" src="/images/mountain.png" alt="mountain" />
      </div>

      <div className="middle">
        <div className="profile">
          <img className="pro" src="https://via.placeholder.com/200" alt="profile" />
          <h2>Hello.</h2>
          <p>
            I'm a web designer and developer based in New Delhi, India. I have a
            passion for web design and love to create for web and mobile devices.
          </p>
        </div>

        <hr />

        <div className="skills">
          <h2>My Skills.</h2>
          {skills.map((skill) => (
            <div className="skill-row" key={skill.title}>
              <img className={skill.imageClass} src={skill.image} alt={skill.title} />
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </div>
          ))}
        </div>

        <hr />

        <div className="contact-me">
          <h2>Get In Touch</h2>
          <p>
            Love football as much as I do? Let&apos;s talk about how great Messi is
            and watch the final together.
          </p>
          <button className="btn" type="button">
            Contact Me
          </button>
        </div>
      </div>

      <div className="bottom">
        <a className="footer-link" href="https://www.linkedin.com/">
          LinkedIn
        </a>
        <a className="footer-link" href="https://twitter.com/">
          Twitter
        </a>
        <a className="footer-link" href="https://www.appbrewery.co/">
          Website
        </a>
        <p className="copyright">© Tanish Saini.</p>
      </div>
    </>
  )
}

export default App
