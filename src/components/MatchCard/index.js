import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, matchStatus, result} = matchDetails

  const mtstetus = matchStatus === 'Won' ? 'green-co' : 'red-co'

  return (
    <div className="list-item-cards">
      <img
        className="component-logo"
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
      />
      <p className="team-name">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={mtstetus}>{matchStatus}</p>
    </div>
  )
}

export default MatchCard
