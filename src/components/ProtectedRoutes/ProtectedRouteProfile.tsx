import {Navigate} from "react-router";
import type {ReactNode} from "react";

interface ProtRouteProps {
    token: string;
    children: ReactNode;
}

const ProtectedRouteProfile = ({token, children}: ProtRouteProps) => {
    if (!token) {
        return <Navigate to='/' replace />
    }
    return children
}

export default ProtectedRouteProfile;