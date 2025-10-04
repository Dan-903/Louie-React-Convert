import React from 'react';

const LoginModal = () => {
  return (
    <div id="modal" className="popupContainer">
      <div className="popupHeader">
        <span className="header_title">Login</span>
        <span className="modal_close"><i className="fa fa-times"></i></span>
      </div>

      <section className="popupBody">
        <div className="social_login">
          <div className="">
            <a href="#" className="social_box fb">
              <span className="icon"><i className="fab fa-facebook"></i></span>
              <span className="icon_title">Connect with Facebook</span>
            </a>

            <a href="#" className="social_box google">
              <span className="icon"><i className="fab fa-google-plus"></i></span>
              <span className="icon_title">Connect with Google</span>
            </a>
          </div>

          <div className="centeredText">
            <span>Or use your Email address</span>
          </div>

          <div className="action_btns">
            <div className="one_half"><a href="#" id="login_form" className="btn">Login</a></div>
            <div className="one_half last"><a href="#" id="register_form" className="btn">Sign up</a></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginModal;