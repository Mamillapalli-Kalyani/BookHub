import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsFillStarFill} from 'react-icons/bs'

import Header from '../Header'
import Footer from '../Footer'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class BookDetails extends Component {
  state = {
    bookDetails: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getBookDetails()
  }

  getBookDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')

    const {match} = this.props

    const {id} = match.params

    const url = `https://apis.ccbp.in/book-hub/books/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      this.setState({
        bookDetails: data.book_details,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {bookDetails} = this.state

    return (
      <div>
        <img src={bookDetails.cover_pic} alt={bookDetails.title} />

        <h1>{bookDetails.title}</h1>
        <p>{bookDetails.author_name}</p>

        <p>
          Avg Rating <BsFillStarFill /> {bookDetails.rating}
        </p>

        <p>Status: {bookDetails.read_status}</p>

        <hr />

        <h1>About Author</h1>
        <p>{bookDetails.about_author}</p>

        <h1>About Book</h1>
        <p>{bookDetails.about_book}</p>
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <div>
        <Header />

        {apiStatus === apiStatusConstants.inProgress && (
          <div testid="loader">
            <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
          </div>
        )}

        {apiStatus === apiStatusConstants.success && this.renderSuccessView()}

        {apiStatus === apiStatusConstants.failure && (
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
              alt="failure view"
            />

            <p>Something went wrong. Please try again</p>

            <button type="button" onClick={this.getBookDetails}>
              Try Again
            </button>
          </div>
        )}

        <Footer />
      </div>
    )
  }
}

export default BookDetails
