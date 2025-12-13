
import './App.css'
import img from "./assets/nav-logo.png";
function App() {
  const logo = img;
  return (
    <div className='main-container'>
    {/* HERO 1 */}
      <div className='hero'>

        {/* NAV BAR 2 */}
        <nav className="navbar navbar-expand-lg">

          {/* NAV CONTAINER 3 */}
          <div className="container-fluid">

            {/* NAV BRAND CONTAINER */}
            <div className='nav-brand-container fade-in-right fade-out-right'>
              {/* NAV BRAND 4 */}
              <img src={logo} alt="nav-logo" className="navbar-brand" />
            {/* NAV BRAND CONTAINER */}
            </div>
            

            {/* NAV BAR NAV 5 */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link fw-bold" aria-current="page" href="#">PORTFOLIO</a>
              </li>
            {/* NAV BAR NAV 5 */}
            </ul>

            {/* NAV CONTAINER 3 */}
          </div>

        {/* NAV BAR 2 */}
        </nav>
        <h1>
          junior full stack developer
          <div className='half'>
            <p> learning Java, HTML, CSS, JavaScript and Japanese </p>
          </div>
        </h1>

    {/* HERO 1 */}
      </div>

      {/* ABOUT 1 */}
      <div className='about-me'>

          <div className='about-me-intro-container'>
            {/* INTRODUCTION */}
            <h4 className='about-me-intro'>methodical and logic-first</h4>
          </div>

          <div className='about-me-middle-container'>
              <div className='about-me-toolkit-container'>
                {/* TOOLKIT */}
                <h5>My Current Toolkit</h5>
                <p>I am currently focused on building a solid foundation in modern full-stack development. I am actively learning the following technologies and working on projects to apply my knowledge:</p>
                <ul>
                  <li>Backend: JavaSE, NodeJS, ExpressJS, REST API</li>
                  <li>Frontend: HTML, CSS, JavaScript (Modern JavaScript, ES6), React</li>
                  <li>Databases: MongoDB, MySQLDB</li>
                  <li>Tools: Git</li>
                  <li>Bonus: Japanese</li>
                </ul>
              </div>

            <div className='about-me-foundation-mindset-vision-container'>
              <div className='about-me-foundation-container'>
                {/* FOUNDATION */}
                <h5>My Foundation</h5>
                <p>My formal education includes high school graduation. My current learning path is dedicated to self-guided mastery in software development. I am committed to continuously building my knowledge base and applying theoretical concepts to real-world projects.</p>
              </div>

              <div className='about-me-mindset-container'>
                {/* MINDSET */}
                <h5>The Developer Behind the Code</h5>
                <p>I approach every challenge and decision with a calm and deliberate mind. I am someone who values logic and structured thinking—I prefer to make the brain think more than to feel emotions. This analytical nature helps me focus on efficient problem-solving and writing clean, reliable code.</p>
              </div>
              
              <div className='about-me-future-vision-container'>
                {/* FUTURE VISION */}
                <h5>My Path Forward</h5>
                <p>I am still on my journey to discover my specific niche within the programming career. For now, my focus is entirely on deepening my understanding of the MERN stack (MongoDB, Express, React, Node.js) and contributing to open-source or personal projects. I am dedicated to turning my learning momentum into real-world software solutions.</p>
              </div>
            </div>
          </div>
          
          <div className='about-me-connect-container'>
            {/* CONNECT */}
            <h5>Let's Connect</h5>
            <ul>
              <li>Location: Myanmar</li>
              <li>GitHub: <a href="https://github.com/Shun89303">Shun89303</a></li>
              <li>Telegram: @TripleShun</li>
            </ul>
          </div>
          
      {/* ABOUT 1 */}
      </div>

      {/* EXPERTISE 1 */}
      <div className='expertise'>

        {/* LEFT */}
        <div className='left'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo omnis eveniet consectetur, consequuntur cum quae ad ipsa delectus fuga, amet dolore soluta natus incidunt, quis ratione eius. Atque laudantium quae magnam. Magnam eum adipisci voluptates eius natus dolorem quaerat accusamus explicabo perspiciatis officia porro, debitis molestiae asperiores fugiat neque corrupti officiis eveniet. Autem, temporibus molestias quo facere minus ab accusantium?</p>
        {/* LEFT */}
        </div>

        {/* MIDDLE */}
        <div className='middle'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo omnis eveniet consectetur, consequuntur cum quae ad ipsa delectus fuga, amet dolore soluta natus incidunt, quis ratione eius. Atque laudantium quae magnam. Magnam eum adipisci voluptates eius natus dolorem quaerat accusamus explicabo perspiciatis officia porro, debitis molestiae asperiores fugiat neque corrupti officiis eveniet. Autem, temporibus molestias quo facere minus ab accusantium?</p>
        {/* MIDDLE */}
        </div>

        {/* RIGHT */}
        <div className='right'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo omnis eveniet consectetur, consequuntur cum quae ad ipsa delectus fuga, amet dolore soluta natus incidunt, quis ratione eius. Atque laudantium quae magnam. Magnam eum adipisci voluptates eius natus dolorem quaerat accusamus explicabo perspiciatis officia porro, debitis molestiae asperiores fugiat neque corrupti officiis eveniet. Autem, temporibus molestias quo facere minus ab accusantium?</p>
        {/* RIGHT */}
        </div>

      {/* EXPERTISE 1 */}
      </div>
    </div>
  )
}

export default App
