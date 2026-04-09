import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import SnacksPage from './pages/SnacksPage';
import StudentsPage from './pages/StudentsPage';
import CreateStudentPage from './pages/CreateStudentPage';
import StudentDetailPage from './pages/StudentDetailPage';

const App = () => (
  <AppShell>
    <Routes>
      <Route path="/" element={<SnacksPage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/students/new" element={<CreateStudentPage />} />
      <Route path="/students/:studentId" element={<StudentDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </AppShell>
);

export default App;