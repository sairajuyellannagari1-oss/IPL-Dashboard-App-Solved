// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import TeamCard from '../TeamCard'

import './index.css'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

class Home extends Component {
  state = {teamCardsList: [], isLoding: true}

  componentDidMount() {
    this.getTeamDitailsCards()
  }

  getTeamDitailsCards = async () => {
    const responce = await fetch('https://apis.ccbp.in/ipl')
    const data = await responce.json()
    const newDataList = data.teams.map(echItem => ({
      id: echItem.id,
      name: echItem.name,
      teamImageUrl: echItem.team_image_url,
    }))

    this.setState({teamCardsList: newDataList, isLoding: false})
  }

  homeComponentrender = () => {
    const {teamCardsList} = this.state
    console.log(teamCardsList)
    return (
      <div className="main-bg">
        <div className="logo-name">
          <img
            className="ipl-logo"
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
          />
          <h1 className="hedding">IPL Dashboard</h1>
        </div>
        <ul className="teamCards">
          {teamCardsList.map(echItem => (
            <li key={echItem.id}>
              <TeamCard cardDetails={echItem} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoding} = this.state
    return (
      <>
        {isLoding ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.homeComponentrender()
        )}
      </>
    )
  }
}

export default Home
