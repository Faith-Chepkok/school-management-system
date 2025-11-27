
import React, { useState, useEffect } from 'react';
import Login from './components/auth/Login';
import Header from './components/layout/Header';
import TabNavigation from './components/layout/TabNavigation';
import SearchBar from './components/common/SearchBar';
import DataTable from './components/common/DataTable';
import FormModal from './components/common/FormModal';
import StatsDashboard from './components/dashboard/StatsDashboard';
import Attendance from './components/attendance/Attendance';
import Reports from './components/reports/Reports';
import { initialStudents, initialTeachers, initialClasses, initialGrades, getNextId } from './data/initialData';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [activeTab, setActiveTab] = useState('students');


  const [students, setStudents] = useState(initialStudents);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [classes, setClasses] = useState(initialClasses);
  const [grades, setGrades] = useState(initialGrades);
  const [attendance, setAttendance] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const filterOptions = {
    students: [
      { 
        key: 'grade', 
        label: 'Grade', 
        type: 'select', 
        options: [
          { value: '9', label: 'Grade 9' },
          { value: '10', label: 'Grade 10' },
          { value: '11', label: 'Grade 11' },
          { value: '12', label: 'Grade 12' }
        ]
      },
      { 
        key: 'section', 
        label: 'Section', 
        type: 'select', 
        options: [
          { value: 'A', label: 'Section A' },
          { value: 'B', label: 'Section B' },
          { value: 'C', label: 'Section C' },
          { value: 'D', label: 'Section D' }
        ]
      }
    ],
    teachers: [
      { 
        key: 'subject', 
        label: 'Subject', 
        type: 'select', 
        options: [
          { value: 'Mathematics', label: 'Mathematics' },
          { value: 'English', label: 'English' },
          { value: 'Science', label: 'Science' },
          { value: 'History', label: 'History' },
          { value: 'Chemistry', label: 'Chemistry' }
        ]
      }
    ],
    classes: [
      { 
        key: 'grade', 
        label: 'Grade', 
        type: 'select', 
        options: [
          { value: '9', label: 'Grade 9' },
          { value: '10', label: 'Grade 10' },
          { value: '11', label: 'Grade 11' },
          { value: '12', label: 'Grade 12' }
        ]
      },
      { 
        key: 'subject', 
        label: 'Subject', 
        type: 'select', 
        options: [
          { value: 'Mathematics', label: 'Mathematics' },
          { value: 'English', label: 'English' },
          { value: 'Science', label: 'Science' }
        ]
      }
    ],
    grades: [
      { 
        key: 'grade', 
        label: 'Grade', 
        type: 'select', 
        options: [
          { value: 'A+', label: 'A+' },
          { value: 'A', label: 'A' },
          { value: 'B+', label: 'B+' },
          { value: 'B', label: 'B' },
          { value: 'C', label: 'C' }
        ]
      }
    ]
  };

  const getCurrentList = () => {
    switch(activeTab) {
      case 'students': return students;
      case 'teachers': return teachers;
      case 'classes': return classes;
      case 'grades': return grades;
      case 'attendance': return attendance;
      default: return [];
    }
  };
  const filteredList = getCurrentList().filter(item => 
    Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveTab('students');
  };

  const handleAdd = () => {
    setFormData({});
    setIsEdit(false);
    setShowForm(activeTab.slice(0, -1)); 
  };

  const handleEdit = (item) => {
    setFormData(item);
    setIsEdit(true);
    setShowForm(activeTab.slice(0, -1));
  };

  const handleSave = () => {
    setLoading(true);
    
    setTimeout(() => {
      if (isEdit) {
        switch(activeTab) {
          case 'students':
            setStudents(students.map(s => s.id === formData.id ? formData : s));
            break;
          case 'teachers':
            setTeachers(teachers.map(t => t.id === formData.id ? formData : t));
            break;
          case 'classes':
            setClasses(classes.map(c => c.id === formData.id ? formData : c));
            break;
          case 'grades':
            setGrades(grades.map(g => g.id === formData.id ? formData : g));
            break;
        }
      } else {
        const newItem = { ...formData, id: getNextId(getCurrentList()) };
        
        switch(activeTab) {
          case 'students':
            setStudents([...students, newItem]);
            break;
          case 'teachers':
            setTeachers([...teachers, newItem]);
            break;
          case 'classes':
            setClasses([...classes, newItem]);
            break;
          case 'grades':
            setGrades([...grades, newItem]);
            break;
        }
      }
      
      setShowForm(false);
      setFormData({});
      setLoading(false);
    }, 500);
  };

  const handleDelete = (id) => {
    switch(activeTab) {
      case 'students':
        setStudents(students.filter(s => s.id !== id));
        break;
      case 'teachers':
        setTeachers(teachers.filter(t => t.id !== id));
        break;
      case 'classes':
        setClasses(classes.filter(c => c.id !== id));
        break;
      case 'grades':
        setGrades(grades.filter(g => g.id !== id));
        break;
    }
  };

  const handleView = (item) => {
    alert(`Viewing details for: ${JSON.stringify(item, null, 2)}`);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(getCurrentList(), null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeTab}_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target.result);
          alert('Data imported successfully!');
        } catch (error) {
          alert('Error importing data: ' + error.message);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const counts = {
    students: students.length,
    teachers: teachers.length,
    classes: classes.length,
    grades: grades.length,
    attendance: attendance.length,
    reports: 0
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={currentUser} onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto p-6">
        {!['attendance', 'reports'].includes(activeTab) && (
          <div className="mb-6">
            <StatsDashboard 
              students={students}
              teachers={teachers}
              classes={classes}
              grades={grades}
            />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md">
          <TabNavigation 
            activeTab={activeTab} 
            setActiveTab={setActiveTab}
            counts={counts}
          />

          <div className="p-6">
            
            {activeTab === 'attendance' && (
              <Attendance 
                students={students}
                attendance={attendance}
                setAttendance={setAttendance}
              />
            )}

            {activeTab === 'reports' && (
              <Reports 
                students={students}
                teachers={teachers}
                classes={classes}
                grades={grades}
                attendance={attendance}
              />
            )}
            {!['attendance', 'reports'].includes(activeTab) && (
              <>
                <SearchBar 
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  onAdd={handleAdd}
                  activeTab={activeTab}
                  onExport={handleExport}
                  onImport={handleImport}
                  filterOptions={filterOptions[activeTab] || []}
                />

                <DataTable 
                  activeTab={activeTab}
                  data={filteredList}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onView={handleView}
                  loading={loading}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <FormModal 
        showForm={showForm}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSave}
        onCancel={() => {
          setShowForm(false);
          setFormData({});
        }}
        isEdit={isEdit}
      />
    </div>
  );
}

export default App;