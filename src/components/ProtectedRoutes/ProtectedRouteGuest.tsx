import {Navigate} from "react-router";
import type {ReactNode} from "react";

interface ProtRouteProps {
    token: string;
    children: ReactNode;
}

const ProtectedRouteGuest = ({token, children}: ProtRouteProps) => {
    if (token) {
        return <Navigate to='/profile' replace />
    }
    return children
}

export default ProtectedRouteGuest;