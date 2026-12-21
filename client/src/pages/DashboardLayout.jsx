import Wrapper from "../assets/wrappers/Dashboard.js";
import { Navbar, BigSidebar, SmallSidebar,Loading } from "../components";
import { createContext, useContext, useState } from "react";
import { Outlet, redirect, useLoaderData, useNavigation,useNavigate } from 'react-router-dom';
import customFetch from '../utils/customFetch';
import { toast } from "react-toastify";

export const loader = async () => {
  try {
    const { data } = await customFetch.get('/users/current-user');
    return data;
  } catch (error) {
    return redirect('/');
  }
};


const DashboardContext = createContext();

const DashboardLayout = ({ isDarkThemeEnabled }) => {

  const {user} = useLoaderData();


  const [showSidebar,setShowSidebar] = useState(false);

  const [isDarkTheme,setIsDarkTheme] = useState(isDarkThemeEnabled);
  
  const navigate = useNavigate();

  const navigation = useNavigation();
  const isPageLoading = navigation.state === "loading";

  console.log(isPageLoading)

const logoutUser = async () => {
  try {
    await customFetch.post("/auth/logout");
    toast.success("Logged out");
    navigate("/");
  } catch (err) {
    toast.error(err.message);
  }
};
  
  const toggleDarkTheme = () => {
    const newDarkTheme = !isDarkTheme;
    setIsDarkTheme(newDarkTheme);
    document.body.classList.toggle("dark-theme", newDarkTheme);
    localStorage.setItem("darkTheme", newDarkTheme);
  };

  const toggleSidebar = () => { setShowSidebar(!showSidebar) }



  return (
    <DashboardContext.Provider value={{user,showSidebar,isDarkTheme,toggleDarkTheme,toggleSidebar,logoutUser}}>
      <Wrapper>
        <main className="dashboard">
          <SmallSidebar />
          <BigSidebar />
          <div>
            <Navbar />
            <div className="dashboard-page">
              {isPageLoading ? <Loading />:<Outlet context={{user}} />}
            </div>
          </div>
        </main>
      </Wrapper>
    </DashboardContext.Provider>
  )
}

export const useDashboardContext = () => useContext(DashboardContext);
export default DashboardLayout