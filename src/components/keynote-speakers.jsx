import React from "react";

export const KeynoteSpeakers = (props) => {
  return (
    <div id="keynote-speakers" className="text-center">
      <div className="container">
        <div className="col-md-8 col-md-offset-2 section-title">
          <h2>Keynote Speakers</h2>
          <p>
            Meet the distinguished speakers who will share their insights and inspire us at this event.
          </p><br></br>
          <p><b>Will be updated</b></p>
        </div>
        {/* <div id="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-3 col-sm-6 team">
                  <div className="thumbnail">
                    {" "}
                    <img src={d.img} alt="..." className="team-img" />
                    <div className="caption">
                      <h4>{d.name}</h4>
                      <p>{d.job}</p>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div> */}
      </div>
    </div>
  );
};
