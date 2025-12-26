import './App.css'
import Guest from "./components/Guest";
import Profile from "./components/Profile";
import {Route, Routes} from "react-router";
import ProtectedRouteProfile from "./components/ProtectedRoutes/ProtectedRouteProfile.tsx";

function App() {
    // TODO: Implement token retrieval from global state logic
    const token = 'tfyuolfyiup';

    return (
        <Routes>
            <Route path="/" element={<Guest/>}/>
            <Route path="/profile" element={
                <ProtectedRouteProfile token={token}>
                    <Profile/>
                </ProtectedRouteProfile>
            }/>
        </Routes>
    )
}

export default App
