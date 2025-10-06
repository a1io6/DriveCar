import { createBrowserRouter } from "react-router-dom";
//home
import Layout from '../../widgets/layout/Layout.tsx'
import Home from "../../pages/Landing/ui/Home.tsx";
import Favorite from "../../components/favorites/Favorite.tsx";
// import CarsList from "../api/CarsList/CarsList.tsx";
// import Company from "../company/Company.tsx";
import SignUpC from "../../pages/user/ui/SignUp/SignUpC.tsx";
import Login from "../../pages/user/ui/login/Login.tsx";

//admin
import AdminDashboard from "../../pages/admin/ui/AdminDashboard/AdminDashboard.tsx";
import AdminCars from "../../pages/admin/ui/AdminCars/AdminCars.tsx";
import AdminAds from "../../pages/admin/ui/AdminAds/AdminAds.tsx";


export const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      { path: "/", element: <Home /> },
      { path: "favorites", element: <Favorite /> },
      // { path: "cars", element: <CarsList /> },
      // { path: "companies", element: <Company /> },
      { path: "signup-client", element: <SignUpC /> },
      { path: "login", element: <Login /> },
    ],
  },
  {
    path: "admin",
    element: <Layout/>,
    children: [
      { path: "admin", element: <AdminDashboard/> },
      { path: "cars", element: <AdminCars/> },
      { path: "ads", element: <AdminAds/> },

    ],
  },
]);
