import React from "react";

export const Committee = (props) => {
  return (
    <div id="committee">
      <div className="container">
        <div className="section-title text-center">
          <h2>Committee</h2>
          <p>
            Behind every great idea is a great team - meet the people who make it happen
          </p>
        </div>
        <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-4">
                  <div className="committee">                
                    <div className="committee-content">
                      <p>{d.text}</p>
                      <div className="committee-meta"> - {d.name} </div>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
        {/* <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-4">
                  <div className="committee">
                    <div className="committee-image">
                      {" "}
                      <img src={d.img} alt="" />{" "}
                    </div>
                    <div className="committee-content">
                      <p>"{d.text}"</p>
                      <div className="committee-meta"> - {d.name} </div>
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
