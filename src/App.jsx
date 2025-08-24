import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";
import NavBar from './Component/NavBar'
import './Css/navbar.css'
import Home from './Pages/Home';
import Footer from './Component/Footer';
import Layout from './Layout';
import SignUp from './Pages/SignUp';
import Login from './Pages/Login';
import Plans from './Pages/Plans';
import { useTranslation } from 'react-i18next';
import UserHome from './Pages/UserHome';
import Profile from './Pages/Profile';
import Settings from './Pages/Settings';
import Payment from './Pages/Payment';
import { userProfile } from './Features/Auth/authThunks';
import { useDispatch, useSelector } from 'react-redux';
import ForgetPassword from './Pages/ForgetPassword';
import ResetPassword from './Pages/ResetPassword';
import Progress from './Pages/Progress';
import Exam from './Pages/Exam';
import FinalExam from './Pages/FinalExam';

function App() {
  const dispatch=useDispatch()
const { user, checkedAuth } = useSelector((state) => state.auth);
useEffect(() => {
  if (!checkedAuth) {
    dispatch(userProfile()); // only run once
  }
}, [dispatch, checkedAuth]);


 const { i18n } = useTranslation();

  useEffect(() => {
    const htmlTag = document.documentElement;
    const currentLang = i18n.language || 'en';

    htmlTag.setAttribute('lang', currentLang);
    htmlTag.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  }, [i18n.language]);
  return (
    <>
  <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
          <Route path='/sign-up' element={<SignUp />} />
          <Route path='/login' element={<Login />} />
          <Route path='/plans' element={<Plans />} />
          <Route path='/user-home' element={<UserHome />} />
          <Route path='/user-progress' element={<Progress />} />
          <Route path='/final-exam/:exam_session_id' element={<FinalExam />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/settings' element={<Settings />} />
          <Route path='/payment/:plan_id' element={<Payment />} />
          <Route path='/forget-password' element={<ForgetPassword />} />
          <Route path='/reset-password/:token' element={<ResetPassword />} />
          <Route path='/exam/:level_id/:qType_id/:exam_session_id' element={<Exam />} />
      </Routes>
    </Router>
  
  {/* <NavBar/>
<Home/>
<Footer/> */}
    </>
  )
}

export default App
