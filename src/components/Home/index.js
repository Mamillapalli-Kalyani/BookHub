import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Slider from 'react-slick'
import {Link} from 'react-router-dom'

import Header from '../Header'
import Footer from '../Footer'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    booksList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getBooks()
  }

  getBooks = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')

    const url = 'https://apis.ccbp.in/book-hub/top-rated-books'

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      this.setState({
        booksList: data.books || [],
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {booksList} = this.state

    const settings = {
      slidesToShow: 4,
      slidesToScroll: 1,
      dots: false,
      infinite: false,
    }

    return (
      <Slider {...settings}>
        {booksList.map(eachBook => (
          <div key={eachBook.id}>
            <Link to={`/books/${eachBook.id}`}>
              <img src={eachBook.cover_pic} alt={eachBook.title} />

              <h1>{eachBook.title}</h1>

              <p>{eachBook.author_name}</p>
            </Link>
          </div>
        ))}
      </Slider>
    )
  }

  renderLoader = () => (
    <div testid='loader'>
      <Loader type='TailSpin' color='#0284C7' height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src='https://assets.ccbp.in/frontend/react-js/api-failure-view.png'
        alt='failure view'
      />

      <p>Something went wrong. Please try again</p>

      <button type='button' onClick={this.getBooks}>
        Try Again
      </button>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    return (
      <div>
        <Header />

        <h1>Find Your Next Favorite Books?</h1>

        <p>
          You are in the right place. Tell us what titles or genres you have
          enjoyed in the past, and we will give you surprisingly insightful
          recommendations.
        </p>

        <h1>Top Rated Books</h1>

        <Link to='/shelf'>
          <button type='button'>Find Books</button>
        </Link>

        {apiStatus === apiStatusConstants.success && this.renderSuccessView()}

        {apiStatus === apiStatusConstants.failure && this.renderFailureView()}

        {apiStatus === apiStatusConstants.inProgress && this.renderLoader()}

        <Footer />
      </div>
    )
  }
}

export default Home
