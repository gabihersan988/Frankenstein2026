import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ResetPasswordForm from '../forms/ResetPasswordForm';

export const ResetPasswordPage = () => {
    const { authRP } = useContext(AuthContext);

    return <ResetPasswordForm authRP={authRP} />;
};

export default ResetPasswordPage;
