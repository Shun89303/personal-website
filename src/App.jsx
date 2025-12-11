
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

        {/* LEFT */}
        <div className='left'>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi natus id voluptatem vel illum reprehenderit, officia blanditiis totam nobis labore!</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus, commodi? Aperiam voluptate ipsam facilis ullam dicta quas id vel repellendus.</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto cupiditate deleniti modi ut sunt eaque blanditiis, quis natus dolores incidunt.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore explicabo cum debitis nam fugiat adipisci, repudiandae aliquid unde, modi illum quisquam omnis vitae id rem assumenda provident eius molestiae iure.</p>
        {/* LEFT */}
        </div>

        {/* RIGHT */}
        <div className='right'>
          <p>Lorem ipsum dolor sit amet.</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo, quibusdam!</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo, quibusdam!</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo, quibusdam!</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo, quibusdam!</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo, quibusdam!</p>
          <p>Lorem ipsum dolor sit amet.</p>
        {/* RIGHT */}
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
