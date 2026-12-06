import React from 'react';
import './cardComp.css';

export default function CardComp(props) {
  return (
    <div className="movie-card">
      <div className="card-image-box">
        <img src={props.image} alt={props.title} />
      </div>

      <div className="card-details">
        <h3 className="movie-title">{props.title}</h3>
        <p className="movie-meta">
          {props.year} • {props.duration} • {props.category}
        </p>
      </div>
    </div>
  );
}
