import React from 'react';

const Clients = () => {
  return (
    <div id="clients" className="the-clients">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="section-heading">
              <h4>Check What <em>The Clients Say</em> About Our App Dev</h4>
              <img src="../assets/images/heading-line-dec.png" alt="" />
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eismod tempor incididunt ut labore et dolore magna.</p>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="naccs">
              <div className="grid">
                <div className="row">
                  <div className="col-lg-7 align-self-center">
                    <div className="menu">
                      <div className="first-thumb active">
                        <div className="thumb">
                          <div className="row">
                            <div className="col-lg-4 col-sm-4 col-12">
                              <h4>David Martino Co</h4>
                              <span className="date">30 November 2021</span>
                            </div>
                            <div className="col-lg-4 col-sm-4 d-none d-sm-block">
                              <span className="category">Financial Apps</span>
                            </div>
                            <div className="col-lg-4 col-sm-4 col-12">
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <span className="rating">4.8</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Add more testimonials as needed */}
                    </div>
                  </div> 
                  <div className="col-lg-5">
                    <ul className="nacc">
                      <li className="active">
                        <div>
                          <div className="thumb">
                            <div className="row">
                              <div className="col-lg-12">
                                <div className="client-content">
                                  <img src="../assets/images/quote.png" alt="" />
                                  <p>"Lorem ipsum dolor sit amet, consectetur adpiscing elit, sed do eismod tempor idunte ut labore et dolore magna aliqua darwin kengan lorem ipsum dolor sit amet, consectetur picing elit massive big blasta."</p>
                                </div>
                                <div className="down-content">
                                  <img src="../assets/images/client-image.jpg" alt="" />
                                  <div className="right-content">
                                    <h4>David Martino</h4>
                                    <span>CEO of David Company</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>          
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;