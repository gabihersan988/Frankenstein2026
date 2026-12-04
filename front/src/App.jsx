import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { ProjectPage } from './pages/ProjectPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Toaster } from 'react-hot-toast';
import QuestionsPage from './pages/QuestionsPages/QuestionsPage';
import QuestionDetailsPage from './pages/QuestionsPages/QuestionDetailsPage';
import NewQuestionPage from './pages/QuestionsPages/NewQuestionPage';
import { CuentaPage } from './pages/CuentaPage';
// import { NewProfile } from './components/ProfileComponents/NewProfile';
import { Crear } from './pages/CrearPage';
import { ProjectsPage } from './pages/ProjectsPage';
import ResponsesOfQuestion from './components/ResponsesComponents/ResponsesOfQuestion';
import { ValidatePage } from './pages/ValidatePage';
import { UpdatePassword } from './pages/UpdatePassword';
import { ValidateCompanyPage } from './pages/ValidateCompanyPage';
import { RejectCompanyPage } from './pages/RejectCompanyPage';

import { UpdateProfile } from './components/ProfileComponents/UpdateProfile';
import { ProfilePublic } from './pages/ProfilePublic';
import { CommunityPage } from './pages/CommunityPage';

// import { UpdateProject } from './components/UpdateProject';
import { ProjectUpdatePage } from './pages/ProjectUpdatePage';

import { NewProfilePage } from './pages/NewProfilePage';

function App() {
    return (
        <div className="min-h-screen flex flex-col bg-zinc-950 font-myFontFamily text-zinc-50 pb-16 md:pb-0 overflow-x-clip">
            <Toaster
                position="bottom-right"
                containerClassName="!bottom-20 md:!bottom-4"
                toastOptions={{
                    style: {
                        background: '#18181b',
                        color: '#fafafa',
                        border: '1px solid #27272a',
                    },
                }}
            />
            <Header />

            <div className="flex-grow flex flex-col">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                        path="/validate/:registrationCode"
                        element={<ValidatePage />}
                    />
                    <Route
                        path="/admin/validate/:id"
                        element={<ValidateCompanyPage />}
                    />
                    <Route
                        path="/admin/reject/:id"
                        element={<RejectCompanyPage />}
                    />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/project/:id" element={<ProjectPage />} />
                    <Route
                        path="/updateproject/:id"
                        element={<ProjectUpdatePage />}
                    />
                    <Route path="/profilepublic/:id" element={<ProfilePublic />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/crear" element={<Crear />} />

                    <Route path="/profile/:id" element={<CuentaPage />} />
                    <Route path="/profileupdate" element={<UpdateProfile />} />
                    <Route path="/questions" element={<QuestionsPage />} />
                    <Route path="/question/:id" element={<QuestionDetailsPage />} />

                    <Route
                        path="/responses/:id"
                        element={<Navigate to="/questions" replace />}
                    />

                    {/* <Route path="/newprofile" element={<NewProfile />} /> */}
                    <Route path="/newprofile" element={<NewProfilePage />} />
                    <Route path="/updatepassword" element={<UpdatePassword />} />

                    <Route
                        path="/questions/newquestion"
                        element={<NewQuestionPage />}
                    />
                    <Route
                        path="/forgot-password"
                        element={<ForgotPasswordPage />}
                    />
                    <Route
                        path="/reset-password/:id/:token"
                        element={<ResetPasswordPage />}
                    />

                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </div>

            <Footer />
        </div>
    );
}

export default App;
