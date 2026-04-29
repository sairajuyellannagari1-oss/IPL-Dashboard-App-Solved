// Write your code here

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {newupdatedData: null, isId: '', isLoding: true}
  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      teamBannerUrl: data.team_banner_url,

      latestMatchDetails: {
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        date: data.latest_match_details.date,
        firstInnings: data.latest_match_details.first_innings,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        matchStatus: data.latest_match_details.match_status,
        result: data.latest_match_details.result,
        secondInnings: data.latest_match_details.second_innings,
        umpires: data.latest_match_details.umpires,
        venue: data.latest_match_details.venue,
        id: data.latest_match_details.id,
      },

      recentMatches: data.recent_matches.map(echItem => ({
        umpires: echItem.umpires,
        result: echItem.result,
        manOfTheMatch: echItem.man_of_the_match,
        id: echItem.id,
        date: echItem.date,
        venue: echItem.venue,
        competingTeam: echItem.competing_team,
        competingTeamLogo: echItem.competing_team_logo,
        firstInnings: echItem.first_innings,
        secondInnings: echItem.second_innings,
        matchStatus: echItem.match_status,
      })),
    }

    this.setState({newupdatedData: updatedData, isId: id, isLoding: false})
  }

  teamMatchesrouter = () => {
    const {newupdatedData, isId} = this.state
    if (!newupdatedData) {
      return (
        <div className="dc-bg ">
          <h1 className="eeeee">Not Found</h1>
        </div>
      )
    }
    const getClassName = () => {
      switch (isId) {
        case 'SH':
          return 'orange-army'
        case 'RCB':
          return 'rcb-bg'
        case 'KKR':
          return 'kkr-bg'
        case 'KXP':
          return 'kxp-bg'
        case 'CSK':
          return 'csk-bg'
        case 'RR':
          return 'rr-bg'
        case 'MI':
          return 'mi-bg'
        case 'DC':
          return 'dc-bg'
        default:
          return 'default-bg'
      }
    }

    const {teamBannerUrl, latestMatchDetails, recentMatches} = newupdatedData
    console.log(recentMatches)
    return (
      <div className={`${getClassName()}`}>
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        <h1 className="latest-matches">Latest Matches</h1>
        <LatestMatch matchDetails={latestMatchDetails} />
        <ul className="cards">
          {recentMatches.map(echItem => (
            <li key={echItem.id}>
              <MatchCard matchDetails={echItem} />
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
          this.teamMatchesrouter()
        )}
      </>
    )
  }
}

export default TeamMatches
