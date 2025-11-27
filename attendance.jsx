
import React, { useState, useEffect } from 'react';
import { Calendar, Check, X, Users, TrendingUp, Download, Filter } from 'lucide-react';

const Attendance = ({ students, attendance, setAttendance }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedSection, setSelectedSection] = useState('all');
  const [attendanceData, setAttendanceData] = useState({});
  const [view, setView] = useState('mark');
  useEffect(() => {
    const existingAttendance = attendance.find(
      a => a.date === selectedDate
    );

    if (existingAttendance) {
      setAttendanceData(existingAttendance.records);
    } else {
      const initialData = {};
      students.forEach(student => {
        initialData[student.id] = 'present';
      });
      setAttendanceData(initialData);
    }
  }, [selectedDate, attendance, students]);
  const filteredStudents = students.filter(student => {
    if (selectedGrade !== 'all' && student.grade !== selectedGrade) return false;
    if (selectedSection !== 'all' && student.section !== selectedSection) return false;
    return true;
  });
  const toggleAttendance = (studentId) => {
    const statuses = ['present', 'absent', 'late'];
    const currentStatus = attendanceData[studentId] || 'present';
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    setAttendanceData(prev => ({
      ...prev,
      [studentId]: nextStatus
    }));
  };
  const saveAttendance = () => {
    const newAttendance = {
      date: selectedDate,
      records: attendanceData
    };

    const existingIndex = attendance.findIndex(a => a.date === selectedDate);
    
    if (existingIndex >= 0) {
      const updated = [...attendance];
      updated[existingIndex] = newAttendance;
      setAttendance(updated);
    } else {
      setAttendance([...attendance, newAttendance]);
    }

    alert('Attendance saved successfully!');
  };

  const calculateStats = () => {
    const total = filteredStudents.length;
    const present = filteredStudents.filter(s => attendanceData[s.id] === 'present').length;
    const absent = filteredStudents.filter(s => attendanceData[s.id] === 'absent').length;
    const late = filteredStudents.filter(s => attendanceData[s.id] === 'late').length;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

    return { total, present, absent, late, percentage };
  };

  const stats = calculateStats();

  const grades = [...new Set(students.map(s => s.grade))].sort();
  const sections = [...new Set(students.map(s => s.section))].sort();

  const getStatusColor = (status) => {
    switch(status) {
      case 'present': return 'bg-green-500';
      case 'absent': return 'bg-red-500';
      case 'late': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'present': return 'Present';
      case 'absent': return 'Absent';
      case 'late': return 'Late';
      default: return 'Unknown';
    }
  };
  const exportReport = () => {
    const reportData = filteredStudents.map(student => ({
      rollNo: student.rollNo,
      name: student.name,
      grade: student.grade,
      section: student.section,
      status: attendanceData[student.id] || 'present'
    }));

    const csv = [
      ['Roll No', 'Name', 'Grade', 'Section', 'Status'],
      ...reportData.map(d => [d.rollNo, d.name, d.grade, d.section, d.status])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance_${selectedDate}.csv`;
    link.click();
  };

  const getStudentAttendanceHistory = (studentId) => {
    const history = attendance.map(a => ({
      date: a.date,
      status: a.records[studentId] || 'present'
    }));
    return history;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Attendance Management</h2>
          <p className="text-gray-600">Mark and track student attendance</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setView('mark')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === 'mark' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Mark Attendance
          </button>
          <button
            onClick={() => setView('history')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === 'history' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            View History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <Users className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600">{stats.present}</p>
            </div>
            <Check className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
            </div>
            <X className="text-red-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Late</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
            </div>
            <Calendar className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Attendance</p>
              <p className="text-2xl font-bold text-blue-600">{stats.percentage}%</p>
            </div>
            <TrendingUp className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline mr-2" size={16} />
              Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Filter className="inline mr-2" size={16} />
              Grade
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Grades</option>
              {grades.map(grade => (
                <option key={grade} value={grade}>Grade {grade}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Section
            </label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Sections</option>
              {sections.map(section => (
                <option key={section} value={section}>Section {section}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={exportReport}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <Download size={18} />
              Export
            </button>
          </div>
        </div>
      </div>

      {view === 'mark' && (
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Mark Attendance - {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredStudents.map(student => (
                <div
                  key={student.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">
                        Grade {student.grade} - Section {student.section} | Roll: {student.rollNo}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setAttendanceData(prev => ({ ...prev, [student.id]: 'present' }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        attendanceData[student.id] === 'present'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => setAttendanceData(prev => ({ ...prev, [student.id]: 'absent' }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        attendanceData[student.id] === 'absent'
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Absent
                    </button>
                    <button
                      onClick={() => setAttendanceData(prev => ({ ...prev, [student.id]: 'late' }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        attendanceData[student.id] === 'late'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Late
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No students found for the selected filters
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
            <button
              onClick={() => {
                const initialData = {};
                students.forEach(student => {
                  initialData[student.id] = 'present';
                });
                setAttendanceData(initialData);
              }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={saveAttendance}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save Attendance
            </button>
          </div>
        </div>
      )}

      {view === 'history' && (
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Attendance History</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Present</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Absent</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Late</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {attendance.sort((a, b) => new Date(b.date) - new Date(a.date)).map((record) => {
                  const total = Object.keys(record.records).length;
                  const present = Object.values(record.records).filter(s => s === 'present').length;
                  const absent = Object.values(record.records).filter(s => s === 'absent').length;
                  const late = Object.values(record.records).filter(s => s === 'late').length;
                  const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

                  return (
                    <tr key={record.date} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {new Date(record.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">{total}</td>
                      <td className="px-4 py-3 text-sm text-green-600 font-medium">{present}</td>
                      <td className="px-4 py-3 text-sm text-red-600 font-medium">{absent}</td>
                      <td className="px-4 py-3 text-sm text-yellow-600 font-medium">{late}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          percentage >= 90 ? 'bg-green-100 text-green-800' :
                          percentage >= 75 ? 'bg-blue-100 text-blue-800' :
                          percentage >= 60 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {percentage}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {attendance.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No attendance records found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;