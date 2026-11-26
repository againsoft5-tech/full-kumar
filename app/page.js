import Header from '../components/Header';
import Icon from '../components/Icon';
import Projects from '../components/Projects';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <>
      <Header />
  <main id="top">
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="employer">
            <span className="logo"><img src="/assets/againsoft.png" alt="Againsoft, Way of Innovation" width={150} height={53} /></span>
            <p><small><i></i>Currently working</small><strong>Software Developer at <span className="grad">Againsoft</span></strong></p>
          </div>
          <p className="kicker plain">// Hi, I'm</p>
          <h1>Full Kumar Roy<span className="grad">Software Developer</span></h1>
          <p className="lead">I build custom OpenCart stores and Python projects, with a strong background in digital marketing.</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View My Projects</a>
            <a className="btn" href="#contact">Contact Me</a>
          </div>
        </div>
        <div className="visual">
          <div className="ring r1"><i></i></div><div className="ring r2"><i></i></div><div className="ring r3"></div>
          <div className="avatar"><img src="/assets/photo.jpg" alt="Full Kumar Roy" /></div>
          <span className="tag">OpenCart <b>•</b> Python</span>
          <div className="code" aria-hidden="true">
            <div className="bar"><i></i><i></i><i></i>fkr.config.py</div>
<pre><em>{"developer"}</em>{" = {\n  \"name\": "}<s>{"\"Full Kumar Roy\""}</s>{",\n  \"role\": "}<s>{"\"Software Developer\""}</s>{",\n  \"stack\": ["}<s>{"\"Python\""}</s>{", "}<s>{"\"OpenCart\""}</s>{"],\n  \"also\": "}<s>{"\"Digital Marketing\""}</s>{",\n}"}</pre>
          </div>
        </div>
      </div>
    </section>

    <section id="about">
      <div className="wrap two">
        <div>
          <p className="kicker">// Who I am</p>
          <h2>About Me</h2>
          <p className="sub">I'm a Computer Science &amp; Engineering graduate from Thakurgaon, Bangladesh. I work on custom OpenCart and Python projects.</p>
          <p className="card note">I joined Againsoft in 2021 in digital marketing, went on to head the department, and moved into software development in 2025. So I think about how a website is built and also how people will find and use it.</p>
        </div>
        <div className="info">
          <div className="card"><span className="ico"><Icon name="cap" /></span><small>Education</small><strong>BSc in Computer Science &amp; Engineering</strong></div>
          <div className="card"><span className="ico"><Icon name="briefcase" /></span><small>Current Role</small><strong>Software Developer at Againsoft</strong></div>
          <div className="card"><span className="ico"><Icon name="code" /></span><small>Focus</small><strong>Custom OpenCart &amp; Python</strong></div>
          <div className="card"><span className="ico"><Icon name="layers" /></span><small>Also</small><strong>Digital Marketing, Design, Video</strong></div>
        </div>
      </div>
    </section>

    <section id="skills" className="alt">
      <div className="wrap">
        <p className="kicker">// What I work with</p>
        <h2>Skills &amp; Technologies</h2>
        <p className="sub">A toolbox across development, marketing and creative work.</p>
        <div className="grid g2">
          <article className="card"><h3><span className="num">01.</span> Development</h3><p className="muted">Building websites and applications</p><ul className="chips"><li>Python</li><li>OpenCart</li><li>Laravel</li></ul></article>
          <article className="card"><h3><span className="num">02.</span> Web Design</h3><p className="muted">Layouts that work on every screen</p><ul className="chips"><li>Responsive Web Design</li></ul></article>
          <article className="card"><h3><span className="num">03.</span> Marketing</h3><p className="muted">Helping products get seen</p><ul className="chips"><li>Digital Marketing</li><li>Team Leadership</li></ul></article>
          <article className="card"><h3><span className="num">04.</span> Creative</h3><p className="muted">Visual content</p><ul className="chips"><li>Graphics Design</li><li>Video Editing</li></ul></article>
        </div>

        <h3 className="group">Education &amp; Training</h3>
        <div className="grid g3">
          <article className="card"><h3>BSc in CSE</h3><p className="muted">Green University<br />CGPA 3.00 / 4.00</p></article>
          <article className="card"><h3>Diploma in Computer Science</h3><p className="muted">Thakurgaon Polytechnic Institute<br />CGPA 3.72 · Session 2016–17</p></article>
          <article className="card"><h3>SSC (Science)</h3><p className="muted">Yeakubpur High School<br />GPA 5.00 / 5.00 · 2015</p></article>
        </div>
        <ul className="chips">
          <li>Digital Marketing · Yes IT · 2021</li>
          <li>Web Development with Laravel · Creative IT Institute · 2020</li>
          <li>Responsive Web Design · Creative IT Institute · 2020</li>
          <li>Video Editing · UYLAB · 2020</li>
          <li>Graphics Design · Projukti-71 · 2020</li>
        </ul>
      </div>
    </section>

    <section id="experience">
      <div className="wrap">
        <p className="kicker">// Where I've worked</p>
        <h2>Experience</h2>
        <p className="sub">From digital marketing to software development.</p>
        <ol className="timeline">
          <li><span className="pill">Aug 2025 – Present</span><span className="pill hot">Current role</span><h3>Software Developer</h3><p className="company">Againsoft</p><p className="muted">Working in software development.</p></li>
          <li><span className="pill">From Sep 2024</span><span className="pill hot">Digital marketing</span><h3>Department Head, Digital Marketing</h3><p className="company">Againsoft</p><p className="muted">Heading the digital marketing department.</p></li>
          <li><span className="pill">From Jan 2021</span><span className="pill hot">Digital marketing</span><h3>Digital Marketing Executive</h3><p className="company">Againsoft</p><p className="muted">Joined Againsoft in digital marketing.</p></li>
        </ol>
      </div>
    </section>

    <section id="projects" className="alt">
      <div className="wrap">
        <p className="kicker">// Selected work</p>
        <h2>Featured Projects</h2>
        <p className="sub">Projects built with OpenCart and Python.</p>
        <Projects />
      </div>
    </section>

    <section id="services">
      <div className="wrap">
        <p className="kicker">// How I can help</p>
        <h2>Services</h2>
        <p className="sub">Support for your website and your online presence.</p>
        <div className="grid g3">
          <article className="card"><span className="ico"><Icon name="cart" /></span><h3>OpenCart Development</h3><p className="muted">Custom OpenCart stores built around your business.</p></article>
          <article className="card"><span className="ico"><Icon name="code" /></span><h3>Python Development</h3><p className="muted">Python based projects and tools.</p></article>
          <article className="card"><span className="ico"><Icon name="devices" /></span><h3>Responsive Web Design</h3><p className="muted">Websites for mobile, tablet and desktop.</p></article>
          <article className="card"><span className="ico"><Icon name="chart" /></span><h3>Digital Marketing</h3><p className="muted">Planning and running online marketing.</p></article>
          <article className="card"><span className="ico"><Icon name="pen" /></span><h3>Graphics Design</h3><p className="muted">Visuals for your brand and campaigns.</p></article>
          <article className="card"><span className="ico"><Icon name="video" /></span><h3>Video Editing</h3><p className="muted">Edited video for promotion and social media.</p></article>
        </div>
      </div>
    </section>

    <section id="contact" className="alt">
      <div className="wrap two">
        <div>
          <p className="kicker">// What's next</p>
          <h2>Let's Build Something Together</h2>
          <p className="sub">Have a project in mind, or just want to talk? Get in touch.</p>
          <div className="card contact-item"><small>Address</small><strong>60, West Agargaon, Sher-E-Bangla Nagar,<br />Dhaka - 1207, Bangladesh</strong></div>
          <a className="card contact-item" href="mailto:Full300378@gmail.com"><small>Email</small><strong>Full300378@gmail.com</strong></a>
          <a className="card contact-item" href="tel:+8801924019483"><small>Mobile</small><strong>+880 1924-019483</strong></a>
        </div>
        <ContactForm />
      </div>
    </section>
  </main>

  <footer><div className="wrap foot"><span>© 2026 Full Kumar Roy</span><a href="#top">Back to top ↑</a></div></footer>
    </>
  );
}
