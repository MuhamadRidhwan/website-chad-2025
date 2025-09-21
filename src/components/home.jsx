import React from "react";

export const Home = (props) => {
  return (
    <div id="home" className="text-center">
      <div className="container">
        {/* <div className="col-md-10 col-md-offset-1 section-title">
         */}
        <div className="home-text">
          <h2>Homes</h2>
          {/* <p>{props.data ? props.data.paragraph : "loading..."}</p> */}

          
          {props.data && props.data.paragraph ? props.data.paragraph.map((para, index) => (
            <p key={index} dangerouslySetInnerHTML={{ __html: para }} />
          )) : "loading..."}

        </div>
        {/* <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.title}-${i}`} className="col-xs-6 col-md-3">
                  {" "}
                  <i className={d.icon}></i>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))
            : "Loading..."}
        </div> */}
      </div>
    </div>
  );
};
