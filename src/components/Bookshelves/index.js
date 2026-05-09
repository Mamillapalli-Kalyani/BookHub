import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch, BsFillStarFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a041-b05cc239ece4',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37e09397-fab2-46f4-9b9a-66b2324b2e22',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '2ab42512-3d05-4fba-8191-5122175b154e',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '361d5fd4-9ea1-4e0c-bd47-da2682a5b7c8',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Bookshelves extends Component {
  state = {
    booksList: [],
    activeShelf: bookshelvesList[0].value,
    searchInput: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getBooks()
  }

  getBooks = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {activeShelf, searchInput} = this.state

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${searchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()

      this.setState({
        booksList: data.books,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  changeShelf = value => {
    this.setState({activeShelf: value}, this.getBooks)
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearch = () => {
    this.getBooks()
  }

  renderBooks = () => {
    const {booksList, searchInput} = this.state

    if (booksList.length === 0) {
      return (
        <div className="no-books-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-books-img.png"
            alt="no books"
            className="no-books-image"
          />

          <p className="no-books-text">
            Your search for {searchInput} did not find any matches.
          </p>
        </div>
      )
    }

    return (
      <ul className="books-list">
        {booksList.map(eachBook => (
          <Link
            to={`/books/${eachBook.id}`}
            key={eachBook.id}
            className="link-item"
          >
            <li className="book-item">
              <img
                src={eachBook.cover_pic}
                alt={eachBook.title}
                className="book-image"
              />

              <div className="book-details">
                <h1 className="book-title">{eachBook.title}</h1>

                <p className="book-author">{eachBook.author_name}</p>

                <p className="book-status">
                  Status: <span>{eachBook.read_status}</span>
                </p>

                <p className="book-rating">
                  Avg Rating
                  <BsFillStarFill className="star-icon" />
                  {eachBook.rating}
                </p>
              </div>
            </li>
          </Link>
        ))}
      </ul>
    )
  }

  render() {
    const {activeShelf, searchInput, apiStatus} = this.state

    const activeLabel = bookshelvesList.find(each => each.value === activeShelf)
      .label

    return (
      <div>
        <Header />

        <div className="bookshelves-container">
          <div className="sidebar">
            <h1 className="sidebar-heading">Bookshelves</h1>

            <ul className="shelf-list">
              {bookshelvesList.map(each => (
                <li key={each.id} className="shelf-item">
                  <button
                    type="button"
                    className={
                      activeShelf === each.value
                        ? 'active-shelf-button'
                        : 'shelf-button'
                    }
                    onClick={() => this.changeShelf(each.value)}
                  >
                    {each.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="books-container">
            <div className="books-header">
              <h1 className="books-heading">{activeLabel} Books</h1>

              <div className="search-container">
                <input
                  type="search"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.onChangeSearch}
                  className="search-input"
                />

                <button
                  testid="searchButton"
                  type="button"
                  onClick={this.onSearch}
                  className="search-button"
                >
                  <BsSearch />
                </button>
              </div>
            </div>

            {apiStatus === apiStatusConstants.inProgress && (
              <div testid="loader" className="loader-container">
                <Loader
                  type="TailSpin"
                  color="#0284C7"
                  height={50}
                  width={50}
                />
              </div>
            )}

            {apiStatus === apiStatusConstants.success && this.renderBooks()}

            {apiStatus === apiStatusConstants.failure && (
              <div className="failure-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
                  alt="failure view"
                  className="failure-image"
                />

                <p className="failure-text">
                  Something went wrong. Please try again
                </p>

                <button
                  type="button"
                  onClick={this.getBooks}
                  className="retry-button"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    )
  }
}

export default Bookshelves
