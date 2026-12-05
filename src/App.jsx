import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './lib/auth.jsx';
import Layout from './components/Layout.jsx';
import { Spinner } from './components/ui.jsx';

// Public Pages
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';

// Student Pages
import StudentDashboard from './pages/student/Dashboard.jsx';
import Diagnostic from './pages/student/Diagnostic.jsx';
import KnowledgeMap from './pages/student/KnowledgeMap.jsx';
import MyRoadmap from './pages/student/MyRoadmap.jsx';
import CodeMentor from './pages/student/CodeMentor.jsx';
import Space from './pages/student/Space.jsx';
import Quiz from './pages/student/Quiz.jsx';
import Tutor from './pages/student/Tutor.jsx';
import GroupStudy from './pages/student/GroupStudy.jsx';
import Analytics from './pages/student/Analytics.jsx';

// Teacher Pages
import TeacherDashboard from './pages/teacher/Dashboard.jsx';
import NewCourse from './pages/teacher/NewCourse.jsx';
import CourseManage from './pages/teacher/CourseManage.jsx';
import LiveRequests from './pages/teacher/LiveRequests.jsx'; // 👈 Added Live Requests Import

// Role-based Route Guard
function Guard({ role, children }) {
  const { user, booting } = useAuth();

  if (booting) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#F0F7FF] dark:bg-[#0F172A]">
        <Spinner label="Loading PathPilot..." />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (role && user.role !== role) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return <Layout>{children}</Layout>;
}

export default function App() {
  const { user, booting } = useAuth();

  if (booting) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#F0F7FF] dark:bg-[#0F172A]">
        <Spinner label="Initializing..." />
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />

      <Route
        path="/login"
        element={user ? <Navigate to={`/${user.role}`} replace /> : <Auth />}
      />

      <Route
        path="/register"
        element={user ? <Navigate to={`/${user.role}`} replace /> : <Auth />}
      />

      {/* Student Routes */}
      <Route
        path="/student"
        element={<Guard role="student"><StudentDashboard /></Guard>}
      />

      <Route
        path="/student/diagnostic"
        element={<Guard role="student"><Diagnostic /></Guard>}
      />

      <Route
        path="/student/map"
        element={<Guard role="student"><KnowledgeMap /></Guard>}
      />

      <Route
        path="/student/roadmap"
        element={<Guard role="student"><MyRoadmap /></Guard>}
      />

      <Route
        path="/student/mentor"
        element={<Guard role="student"><CodeMentor /></Guard>}
      />

      <Route
        path="/student/space"
        element={<Guard role="student"><Space /></Guard>}
      />

      <Route
        path="/student/quiz"
        element={<Guard role="student"><Quiz /></Guard>}
      />

      <Route
        path="/student/tutor"
        element={<Guard role="student"><Tutor /></Guard>}
      />

      <Route
        path="/student/groups"
        element={<Guard role="student"><GroupStudy /></Guard>}
      />

      <Route
        path="/student/analytics"
        element={<Guard role="student"><Analytics /></Guard>}
      />

      {/* Teacher Routes */}
      <Route
        path="/teacher"
        element={<Guard role="teacher"><TeacherDashboard /></Guard>}
      />

      <Route
        path="/teacher/new"
        element={<Guard role="teacher"><NewCourse /></Guard>}
      />

      {/* 👇 Added Live Requests Route */}
      <Route
        path="/teacher/live-requests"
        element={<Guard role="teacher"><LiveRequests /></Guard>}
      />

      <Route
        path="/teacher/course/:id"
        element={<Guard role="teacher"><CourseManage /></Guard>}
      />

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}