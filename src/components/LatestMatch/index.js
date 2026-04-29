import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    firstInnings,
    manOfTheMatch,
    result,
    secondInnings,
    umpires,
    venue,
  } = matchDetails

  return (
    <div className="latest-matche-di">
      <div>
        <p className="c-name">{competingTeam}</p>
        <p className="date">{date}</p>
        <p className="venue">{venue}</p>
        <p className="result">{result}</p>
      </div>

      <img
        className="competingTeamLogo"
        src={competingTeamLogo}
       alt={`latest match ${competingTeam}`}
      />

      <div>
        <p className="result1">First Innings</p>
        <p className="result">{firstInnings}</p>

        <p className="result1">Second Innings</p>
        <p className="result">{secondInnings}</p>

        <p className="result1">Man Of The Match</p>
        <p className="result">{manOfTheMatch}</p>

        <p className="result1">Umpires</p>
        <p className="result">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
