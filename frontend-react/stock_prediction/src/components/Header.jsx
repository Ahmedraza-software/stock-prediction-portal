import React from 'react';
import '../assets/css/style.css';

const Header = () => {
  return (
    <div className=' text-light pt-4 align-item-start'>
      <nav className='navbar container'>
        <a className='text navbar-brand text-light' href=''>Stock Prediction Portal</a>
        <div>
          <a className='btn btn-outline-info  text-light text-small' href=''>Login</a>&nbsp;
          <a className='btn btn-info   text-small' href=''>Register</a>
        </div>
      </nav>
    </div>
  );
}

export default Header;
  