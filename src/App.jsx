import { useState } from 'react';
import './App.css'

/*
    NBA Lottery Simulator (Using newly proposed "anti-tanking" rules)
    - 16 teams in the lottery (seeds 1-16)
    - Each team has a certain number of "balls" in the lottery, and the three worst teams have a "floor" of 12,
      everyone else has a floor of 16
    - Lottery process:
        1. For each pick from 1 to 16:
            a. Randomly draw a ball from the pool of remaining balls.
            b. The team that owns that ball gets the pick.
            c. Remove all of that team's balls from the pool.
        2. After all picks are drawn, check for any floor violations
*/

// Teams and all their information
const TEAMS = [
    // Relegation zone (bottom 3) — 2 balls, floor 12
    { id: 1,  name: "Washington Wizards",    seed: 1,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/wsh.png" },
    { id: 2,  name: "Indiana Pacers",        seed: 2,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/ind.png" },
    { id: 3,  name: "Brooklyn Nets",         seed: 3,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/bkn.png" },
  
    // Missed playoffs and play-in entirely — 3 balls
    { id: 4,  name: "Utah Jazz",             seed: 4,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/utah.png" },
    { id: 5,  name: "Sacramento Kings",      seed: 5,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/sac.png" },
    { id: 6,  name: "Memphis Grizzlies",     seed: 6,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/mem.png" },
    { id: 7,  name: "New Orleans Pelicans",  seed: 7,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/no.png" },
    { id: 8,  name: "Dallas Mavericks",      seed: 8,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/dal.png" },
    { id: 9,  name: "Chicago Bulls",         seed: 9,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/chi.png" },
    { id: 10, name: "Milwaukee Bucks",       seed: 10, balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/mil.png" },
  
    // 9th and 10th play-in seeds — 2 balls
    { id: 11, name: "Golden State Warriors", seed: 11, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/gs.png" },
    { id: 12, name: "Los Angeles Clippers",  seed: 12, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/lac.png" },
    { id: 13, name: "Miami Heat",            seed: 13, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/mia.png" },
    { id: 14, name: "Charlotte Hornets",     seed: 14, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/cha.png" },
  
    // 7v8 play-in losers — 1 ball
    { id: 15, name: "Orlando Magic",         seed: 15, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/orl.png" },
    { id: 16, name: "Phoenix Suns",          seed: 16, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/phx.png" },
  ];

// Create a weighted random draw from the pool of teams, where the weight is determined by the number of balls each team has
  function weightedDraw(pool) {
    let totalBalls = 0;
    for (const team of pool) {
      totalBalls += team.balls;
    }

    // Generate a random number between 0 and totalBalls - 1, then iterate through the pool and subtract each team's balls until we find the winner
    let randomBall = Math.floor(Math.random() * totalBalls);
    for (let i = 0; i < pool.length; i++) {
      randomBall -= pool[i].balls;
      if (randomBall < 0) {
        return pool[i];
      }
    }
  }
  
  // Run the lottery, returning an array of results in the form { pick: 1, team: { ... } }
  function runLottery(teams) {
    const results = [];
    let pool = [...teams];
  
    // Draw from pick 16 down to pick 1
    for (let pick = 16; pick >= 1; pick--) {
      const winner = weightedDraw(pool);
      results.push({ pick, team: winner });
      pool = pool.filter(t => t.id !== winner.id);
    }
  
    // Sort results so pick #1 shows first
    results.sort((a, b) => a.pick - b.pick);
  
    return results;
  }

  // React component to display the lottery simulator
  export default function App() {
    const [results, setResults] = useState([]);
    const [hasRun, setHasRun] = useState(false);

    function handleRunLottery() {
      const lotteryResults = runLottery(TEAMS);
      setResults(lotteryResults);
      setHasRun(true);
    }

    return (
        <div className="container">
          <h1>NBA 3-2-1 Mock Lottery Simulator</h1>
          <button onClick={handleRunLottery}>
            {hasRun ? "Run Again" : "Run Lottery"}
          </button>
      
          <div className="tables">
            {/* Left — odds table, always visible */}
            <table>
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Odds (Pick #1)</th>
                  <th>Floor</th>
                </tr>
              </thead>
              <tbody>
                {TEAMS.map(team => (
                  <tr key={team.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={team.logo} alt={team.name} width={30} height={30} />
                        {team.name}
                      </div>
                    </td>
                    <td>{((team.balls / 37) * 100).toFixed(1)}%</td>
                    <td>#{team.floor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
      
            {/* Right — results table, empty until run */}
            <table>
              <thead>
                <tr>
                  <th>Pick</th>
                  <th>Team</th>
                </tr>
              </thead>
              <tbody>
                {hasRun ? results.map(({ pick, team }) => (
                  <tr key={pick}>
                    <td>#{pick}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={team.logo} alt={team.name} width={30} height={30} />
                        {team.name}
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={2} style={{ textAlign: 'center', color: 'gray' }}>Run the lottery to see results</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      );
  }