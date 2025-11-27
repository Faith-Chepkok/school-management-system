
import React from 'react';
import { Users, GraduationCap, BookOpen, Award, TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue, subtitle }) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  const bgClasses = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
    red: 'bg-red-50',
    yellow: 'bg-yellow-50',
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl font-bold text-gray-900 mb-2`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              {trend === 'up' ? (
                <TrendingUp size={16} className="text-green-600" />
              ) : (
                <TrendingDown size={16} className="text-red-600" />
              )}
              <span className={`text-sm font-medium ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {trendValue}
              </span>
              <span className="text-xs text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        <div className={`${bgClasses[color]} p-3 rounded-lg`}>
          <Icon className={`${colorClasses[color]} text-white`} size={28} />
        </div>
      </div>
    </div>
  );
};

const StatsDashboard = ({ students, teachers, classes, grades }) => {
  const avgScore = grades.length > 0 
    ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(1)
    : 0;

  const passingGrades = grades.filter(g => g.score >= 60).length;
  const passingRate = grades.length > 0 
    ? ((passingGrades / grades.length) * 100).toFixed(1)
    : 0;

  const gradeDistribution = {
    'A+': grades.filter(g => g.score >= 95).length,
    'A': grades.filter(g => g.score >= 90 && g.score < 95).length,
    'B+': grades.filter(g => g.score >= 85 && g.score < 90).length,
    'B': grades.filter(g => g.score >= 75 && g.score < 85).length,
    'C': grades.filter(g => g.score >= 60 && g.score < 75).length,
    'Below C': grades.filter(g => g.score < 60).length,
  };

  const scores = grades.map(g => g.score);
  const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
  const lowestScore = scores.length > 0 ? Math.min(...scores) : 0;

  const uniqueSubjects = new Set(classes.map(c => c.subject)).size;

  const studentsByGrade = students.reduce((acc, student) => {
    acc[student.grade] = (acc[student.grade] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Students" 
          value={students.length}
          icon={Users}
          color="blue"
          trend="up"
          trendValue="+5.2%"
          subtitle="Active enrollments"
        />
        <StatCard 
          title="Total Teachers" 
          value={teachers.length}
          icon={GraduationCap}
          color="green"
          trend="up"
          trendValue="+2.1%"
          subtitle="Active staff members"
        />
        <StatCard 
          title="Total Classes" 
          value={classes.length}
          icon={BookOpen}
          color="purple"
          subtitle={`${uniqueSubjects} subjects`}
        />
        <StatCard 
          title="Average Score" 
          value={`${avgScore}%`}
          icon={Award}
          color="orange"
          trend={avgScore >= 75 ? 'up' : 'down'}
          trendValue={`${avgScore >= 75 ? '+' : '-'}3.4%`}
          subtitle={`${passingRate}% passing rate`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h3>
          <div className="space-y-3">
            {Object.entries(gradeDistribution).map(([grade, count]) => (
              <div key={grade} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    grade === 'A+' || grade === 'A' ? 'bg-green-100 text-green-800' :
                    grade === 'B+' || grade === 'B' ? 'bg-blue-100 text-blue-800' :
                    grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {grade}
                  </span>
                  <span className="text-sm text-gray-600">{count} students</span>
                </div>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      grade === 'A+' || grade === 'A' ? 'bg-green-500' :
                      grade === 'B+' || grade === 'B' ? 'bg-blue-500' :
                      grade === 'C' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${grades.length > 0 ? (count / grades.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Highest Score</p>
                <p className="text-2xl font-bold text-green-600">{highestScore}%</p>
              </div>
              <TrendingUp className="text-green-600" size={32} />
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Lowest Score</p>
                <p className="text-2xl font-bold text-red-600">{lowestScore}%</p>
              </div>
              <TrendingDown className="text-red-600" size={32} />
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Total Assessments</p>
                <p className="text-2xl font-bold text-blue-600">{grades.length}</p>
              </div>
              <Award className="text-blue-600" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Students by Grade</h3>
          <div className="space-y-3">
            {Object.entries(studentsByGrade).sort().map(([grade, count]) => (
              <div key={grade} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold">{grade}</span>
                  </div>
                  <span className="text-sm text-gray-600">Grade {grade}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">{count}</span>
                  <Users size={16} className="text-gray-400" />
                </div>
              </div>
            ))}
            {Object.keys(studentsByGrade).length === 0 && (
              <p className="text-center text-gray-500 text-sm py-4">No students enrolled</p>
            )}
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-center transition-all">
            <Users size={24} className="mx-auto mb-2" />
            <span className="text-sm">Enroll Student</span>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-center transition-all">
            <BookOpen size={24} className="mx-auto mb-2" />
            <span className="text-sm">Create Class</span>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-center transition-all">
            <Award size={24} className="mx-auto mb-2" />
            <span className="text-sm">Enter Grades</span>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-center transition-all">
            <GraduationCap size={24} className="mx-auto mb-2" />
            <span className="text-sm">Add Teacher</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;