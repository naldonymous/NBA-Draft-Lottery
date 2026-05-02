import { useState } from 'react';
import './App.css'

const TEAMS = [
    // Seed 1-3: Relegation zone — 2 balls, floor 12 (per new format)
    { id: 1,  name: "Washington Wizards",      seed: 1,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/wsh.png" },
    { id: 2,  name: "Indiana Pacers",          seed: 2,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/ind.png" },
    { id: 3,  name: "Brooklyn Nets",           seed: 3,  balls: 2, floor: 12, logo: "https://a.espncdn.com/i/teamlogos/nba/500/bkn.png" },
  
    // Seed 4-10: Middle tier — 3 balls
    { id: 4,  name: "Utah Jazz",               seed: 4,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/utah.png" },
    { id: 5,  name: "Sacramento Kings",        seed: 5,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/sac.png" },
    { id: 6,  name: "Chicago Bulls",           seed: 6,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/chi.png" },
    { id: 7,  name: "Milwaukee Bucks",         seed: 7,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/mil.png" },
    { id: 8,  name: "Memphis Grizzlies",       seed: 8,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/mem.png" },
    { id: 9,  name: "Charlotte Hornets",       seed: 9,  balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/cha.png" },
    { id: 10, name: "Atlanta Hawks",           seed: 10, balls: 3, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/atl.png" },
  
    // Seed 11-12: Play-in 9th/10th — 2 balls
    { id: 11, name: "Dallas Mavericks",        seed: 11, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/dal.png" },
    { id: 12, name: "Philadelphia 76ers",      seed: 12, balls: 2, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/phi.png" },
  
    // Seed 13-16: Play-in losers — 1 ball
    { id: 13, name: "Golden State Warriors",   seed: 13, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/gs.png" },
    { id: 14, name: "New Orleans Pelicans",    seed: 14, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/no.png" },
    { id: 15, name: "Portland Trail Blazers",  seed: 15, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/por.png" },
    { id: 16, name: "San Antonio Spurs",       seed: 16, balls: 1, floor: 16, logo: "https://a.espncdn.com/i/teamlogos/nba/500/sa.png" },
  ];

  function weightedDraw(pool) {
    // TODO: implement weighted random draw based on balls
  }
  
  function runLottery(teams) {
    // TODO: implement lottery logic to determine draft order
  }