import React from 'react';
import '../assets/css/style.css'; // make sure path is correct

const Main = () => {
  return (
   <>
   <div className='container '>
    <div className='p-5 text-center bg-light-dark rounded mt-7 '>

      <h1 className='mb-4 text-light text'>Stock Prediction Portal</h1>
      
      <p className= ' text-paragraph mb-3 text-light lead'>Welcome to the Stock Prediction Portal! This platform helps you track and predict stock market trends using advanced analytics and machine learning models. Stay informed with accurate insights, make smarter investment decisions, and explore personalized stock predictions by logging in. Our goal is to provide a simple, intuitive interface for both beginners and experienced traders to monitor and analyze the market effectively.</p>
    <a className='btn btn-outline-info text-light  text-small' href=''>Login now</a>
    </div>

   </div>
   </>
  );
};

export default Main;
