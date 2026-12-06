import React from 'react';
import CardComp from './components/CardComp';
import './App.css';

let movies = [
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/ant-man.webp',
    title: "Ant-Man",
    year: "2015",
    duration: "1h 57m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/avng-endgame.webp',
    title: "Avengers: Endgame",
    year: "2019",
    duration: "3h 1m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/captan-america.avif',
    title: "Captain America: Brave New World",
    year: "2025",
    duration: "1h 58m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/dare-devil.avif',
    title: "Daredevil: Born Again Season 2",
    year: "2026",
    duration: "8 Episodes",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/deadpool.avif',
    title: "Deadpool & Wolverine",
    year: "2024",
    duration: "2h 8m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/doctor-strange.webp',
    title: "Doctor Strange in the Multiverse of Madness",
    year: "2022",
    duration: "2h 6m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/iron-man.webp',
    title: "Iron Man",
    year: "2008",
    duration: "2h 6m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/iron-man-two.webp',
    title: "Iron Man 2",
    year: "2010",
    duration: "2h 4m",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/loki.webp',
    title: "Loki",
    year: "2021",
    duration: "2 Seasons",
    category: "Marvel"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/shang-chi.webp',
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: "2021",
    duration: "2h 12m",
    category: "Marvel"
  }
];

let sports = [
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/sports/del-ker.avif',
    title: "Delhi vs Kerala",
    tournament: "Syed Mushtaq Ali Trophy",
    type: "Match",
    category: "Cricket"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/sports/har-del.avif',
    title: "Haryana Warriors vs Delhi Royals",
    tournament: "Super 90 Season 4",
    type: "Match",
    category: "Cricket"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/sports/pun-and-highlights.avif',
    title: "Highlights: Punjab vs Andhra",
    tournament: "Syed Mushtaq Ali Trophy",
    type: "Highlights",
    category: "Cricket"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/sports/pun-mum-first-innings.avif',
    title: "Punjab Smash 326! 3rd Highest T20 Total",
    tournament: "Syed Mushtaq Ali Trophy",
    type: "Top Moment",
    category: "Cricket"
  },
  {
    image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/sports/raj-mum.avif',
    title: "Rajasthan vs Mumbai",
    tournament: "Syed Mushtaq Ali Trophy",
    type: "Match",
    category: "Cricket"
  }
];


export default function App() {
  return (
    <>
    <div className="app-container">
      
      <h2 className="section-heading">Marvel</h2>

      <div className="cards-row">
        {movies.map((cv)=>{
          return <CardComp
          image= {cv.image}
          title={cv.title}
          year={cv.year}
          duration={cv.duration}
          category={cv.category}
          />
        })}
      </div>

      <br/>
      <br/>

      <h2 className="section-heading">Sports</h2>

      <div className="cards-row">
        {sports.map((cv)=>{
          return <CardComp
          image= {cv.image}
          title={cv.title}
          year={cv.tournament}
          duration={cv.type}
          category={cv.category}
          />
        })}
      </div>

    </div>
  </>
  );
}
