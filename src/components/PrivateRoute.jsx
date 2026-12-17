
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = ({publicPage = false,adminOnly = false}) => {
    const { user } = useSelector((state) =>state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");
    if(publicPage){
        return user ? <Navigate to="/" /> : <Outlet />
    }
    if(adminOnly){
      if(!isAdmin){
        return <Navigate to="/"/>
      }
       
    }
  return  user ?  <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute
/*• 1. <Outlet /> ek Placeholder Hai: <Outlet /> koi wait karne wala function nahi hai, balki ek khali jagah (slot) hai jahan React Router child route (jaise <LogIn /> ya <Checkout />) ko screen par render karta hai.
• 2. if (publicPage) Block (Login/Register ke liye): Jab user /login par hota hai (publicPage = true), toh sirf if (publicPage) block chalta hai aur function wahin return ho jaata hai. Pehle user null hone par <Outlet /> (<LogIn />) dikhta hai, aur login success hote hi Redux update hone par component re-render hota hai aur isi block se <Navigate to="/" /> chal kar user ko Home page par bhej deta hai (last line kabhi nahi chalti).
• 3. Last Line (Protected Pages ke liye): Last line (return user ? <Outlet /> : <Navigate to="/login" />) sirf tab chalti hai jab publicPage = false ho (jaise /checkout ya /admin). Tab yeh check karti hai ki agar user logged-in hai toh page (<Outlet />) dikhao, warna /login par bhej do.
*/