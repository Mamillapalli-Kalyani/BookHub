import {Link} from 'react-router-dom'

const NotFound = () => (
  <div>
    <img
      src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
      alt="not found"
    />

    <h1>Page Not Found</h1>

    <p>We are sorry, the page you requested could not be found.</p>

    <Link to="/">
      <button type="button">Go Back to Home</button>
    </Link>
  </div>
)

export default NotFound
