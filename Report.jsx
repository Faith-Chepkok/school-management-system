
import React, { useState } from 'react';
import { BarChart3, PieChart, Download, FileText, Users, Award, Calendar, TrendingUp } from 'lucide-react';

const Reports = ({ students, teachers, classes, grades, attendance }) => {
  const [selectedReport, setSelectedReport] = useState('overview');

  const calculateStats = () => {
    const studentsByGrade = students.reduce((acc, student) => {
      acc[student.grade] = (acc[student.grade] || 0) + 1;
      return acc;
    }, {});

    const studentsBySection = students.reduce((acc, student) => {
      acc[student.section] = (acc[student.section] || 0) + 1;
      return acc;
    }, {});

    const avgScore = grades.length > 0 
      ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(1)
      : 0;

    const gradeDistribution = {
      'A+': grades.filter(g => g.score >= 95).length,
      'A': grades.filter(g => g.score >= 90 && g.score < 95).length,
      'B+': grades.filter(g => g.score >= 85 && g.score < 90).length,
      'B': grades.filter(g => g.score >= 75 && g.score < 85).length,
      'C': grades.filter(g => g.score >= 60 && g.score < 75).length,
      'Below C': grades.filter(g => g.score < 60).length,
    };

    const subjectPerformance = grades.reduce((acc, grade) => {
      if (!acc[grade.subject]) {
        acc[grade.subject] = { total: 0, count: 0 };
      }
      acc[grade.subject].total += grade.score;
      acc[grade.subject].count += 1;
      return acc;
    }, {});

    const subjectAverages = Object.entries(subjectPerformance).map(([subject, data]) => ({
      subject,
      average: (data.total / data.count).toFixed(1)
    }));

    const teachersBySubject = teachers.reduce((acc, teacher) => {
      acc[teacher.subject] = (acc[teacher.subject] || 0) + 1;
      return acc;
    }, {});
    const attendanceStats = attendance.map(record => {
      const total = Object.keys(record.records).length;
      const present = Object.values(record.records).filter(s => s === 'present').length;
      return {
        date: record.date,
        percentage: total > 0 ? ((present / total) * 100).toFixed(1) : 0
      };
    });

    const avgAttendance = attendanceStats.length > 0
      ? (attendanceStats.reduce((sum, a) => sum + parseFloat(a.percentage), 0) / attendanceStats.length).toFixed(1)
      : 0;

    return {
      studentsByGrade,
      studentsBySection,
      avgScore,
      gradeDistribution,
      subjectAverages,
      teachersBySubject,
      attendanceStats,
      avgAttendance
    };
  };

  const stats = calculateStats();
  const reportTypes = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'students', label: 'Student Report', icon: Users },
    { id: 'performance', label: 'Performance Report', icon: Award },
    { id: 'attendance', label: 'Attendance Report', icon: Calendar },
  ];

  const generatePDF = () => {
    alert('PDF generation would be implemented with a library like jsPDF or react-pdf');
  };

  const generateExcel = () => {
    alert('Excel generation would be implemented with a library like xlsx');
  };

  const OverviewReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <Users size={32} className="mb-2" />
          <p className="text-3xl font-bold">{students.length}</p>
          <p className="text-blue-100">Total Students</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <Users size={32} className="mb-2" />
          <p className="text-3xl font-bold">{teachers.length}</p>
          <p className="text-green-100">Total Teachers</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <Award size={32} className="mb-2" />
          <p className="text-3xl font-bold">{stats.avgScore}%</p>
          <p className="text-purple-100">Average Score</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
          <TrendingUp size={32} className="mb-2" />
          <p className="text-3xl font-bold">{stats.avgAttendance}%</p>
          <p className="text-orange-100">Avg Attendance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Students by Grade</h3>
          <div className="space-y-3">
            {Object.entries(stats.studentsByGrade).sort().map(([grade, count]) => (
              <div key={grade} className="flex items-center justify-between">
                <span className="text-gray-700">Grade {grade}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full"
                      style={{ width: `${(count / students.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-gray-900 font-medium w-8">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h3>
          <div className="space-y-3">
            {Object.entries(stats.gradeDistribution).map(([grade, count]) => (
              <div key={grade} className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  grade === 'A+' || grade === 'A' ? 'bg-green-100 text-green-800' :
                  grade === 'B+' || grade === 'B' ? 'bg-blue-100 text-blue-800' :
                  grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {grade}
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${
                        grade === 'A+' || grade === 'A' ? 'bg-green-500' :
                        grade === 'B+' || grade === 'B' ? 'bg-blue-500' :
                        grade === 'C' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${grades.length > 0 ? (count / grades.length) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="text-gray-900 font-medium w-8">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );


  const StudentReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Student Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Roll No</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Grade</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Section</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map(student => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{student.rollNo}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{student.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{student.grade}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{student.section}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{student.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{student.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );


  const PerformanceReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance by Subject</h3>
          <div className="space-y-4">
            {stats.subjectAverages.sort((a, b) => b.average - a.average).map(({ subject, average }) => (
              <div key={subject}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{subject}</span>
                  <span className="text-sm font-bold text-gray-900">{average}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${
                      average >= 90 ? 'bg-green-500' :
                      average >= 75 ? 'bg-blue-500' :
                      average >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${average}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
          <div className="space-y-3">
            {grades
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
              .map((grade, index) => (
                <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-400 text-yellow-900' :
                      index === 1 ? 'bg-gray-300 text-gray-700' :
                      index === 2 ? 'bg-orange-300 text-orange-900' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{grade.studentName}</p>
                      <p className="text-xs text-gray-600">{grade.subject}</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-900">{grade.score}%</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AttendanceReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Attendance History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Present</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Absent</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Late</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {stats.attendanceStats.map((stat, index) => {
                const record = attendance[index];
                const total = Object.keys(record.records).length;
                const present = Object.values(record.records).filter(s => s === 'present').length;
                const absent = Object.values(record.records).filter(s => s === 'absent').length;
                const late = Object.values(record.records).filter(s => s === 'late').length;

                return (
                  <tr key={stat.date} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {new Date(stat.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-green-600 font-medium">{present}</td>
                    <td className="px-4 py-3 text-sm text-red-600 font-medium">{absent}</td>
                    <td className="px-4 py-3 text-sm text-yellow-600 font-medium">{late}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        stat.percentage >= 90 ? 'bg-green-100 text-green-800' :
                        stat.percentage >= 75 ? 'bg-blue-100 text-blue-800' :
                        stat.percentage >= 60 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {stat.percentage}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {attendance.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No attendance records available
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Reports & Analytics</h2>
          <p className="text-gray-600">Comprehensive insights and data analysis</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={generatePDF}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <FileText size={18} />
            Export PDF
          </button>
          <button
            onClick={generateExcel}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download size={18} />
            Export Excel
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {reportTypes.map(type => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => setSelectedReport(type.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedReport === type.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Icon size={18} />
              {type.label}
            </button>
          );
        })}
      </div>

      {/* Report Content */}
      <div>
        {selectedReport === 'overview' && <OverviewReport />}
        {selectedReport === 'students' && <StudentReport />}
        {selectedReport === 'performance' && <PerformanceReport />}
        {selectedReport === 'attendance' && <AttendanceReport />}
      </div>
    </div>
  );
};

export default Reports;