import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/AuthContext'
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute'
import { PublicRoute } from '../features/auth/components/PublicRoute'
import { LoginPage } from '../features/auth/pages/LoginPage'
import { RegisterPage } from '../features/auth/pages/RegisterPage'
import { VerifyEmailPage } from '../features/auth/pages/VerifyEmailPage'
import { RecoverPasswordPage } from '../features/auth/pages/RecoverPasswordPage'
import { VerifyCertificatePage } from '../features/certificates/pages/VerifyCertificatePage'
import { CoursePage } from '../features/course/pages/CoursePage'
import { DiagnosticPage } from '../features/diagnostic/pages/DiagnosticPage'
import { ResultPage } from '../features/diagnostic/pages/ResultPage'
import { ResourcesPage } from '../features/resources/pages/ResourcesPage'
import { AccountPage } from '../features/account/pages/AccountPage'
import { HomePage } from '../features/home/pages/HomePage'
import { TextReviewPage } from '../features/textReview/pages/TextReviewPage'
import { ProductFeedbackPage } from '../features/productValidation/pages/ProductFeedbackPage'
import { AppShell } from './layout/AppShell'
import { NotFoundPage } from './pages/NotFoundPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/acceso" replace />} />
          <Route element={<PublicRoute />}>
            <Route path="/acceso" element={<LoginPage />} />
            <Route path="/registro" element={<RegisterPage />} />
            <Route path="/recuperar-contrasena" element={<RecoverPasswordPage />} />
          </Route>
          {/* Fuera de PublicRoute: abre la sesión y termina su animación antes de ir al inicio. */}
          <Route path="/verificar-correo" element={<VerifyEmailPage />} />
          <Route path="/verificar-certificado/:code?" element={<VerifyCertificatePage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/inicio" element={<HomePage />} />
              {/* El panel ahora es el propio Inicio: se conserva la dirección para enlaces guardados. */}
              <Route path="/panel" element={<Navigate to="/inicio" replace />} />
              <Route path="/evaluacion" element={<DiagnosticPage />} />
              <Route path="/evaluacion/resultado" element={<ResultPage />} />
              <Route path="/orientacion-privada" element={<TextReviewPage />} />
              <Route path="/curso" element={<CoursePage />} />
              <Route path="/recursos" element={<ResourcesPage />} />
              <Route path="/evaluar-plataforma" element={<ProductFeedbackPage />} />
              <Route path="/mi-cuenta" element={<AccountPage />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
