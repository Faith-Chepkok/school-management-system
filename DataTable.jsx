
import React, { useState } from 'react';
import { Edit2, Trash2, Eye, ChevronDown, ChevronUp, MoreVertical } from 'lucide-react';

const DataTable = ({ 
  activeTab, 
  data, 
  onEdit, 
  onDelete, 
  onView,
  loading = false 
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [showActions, setShowActions] = useState(null);

  const headers = {
    students: [
      { key: 'rollNo', label: 'Roll No', sortable: true },
      { key: 'name', label: 'Name', sortable: true },
      { key: 'grade', label: 'Grade', sortable: true },
      { key: 'section', label: 'Section', sortable: true },
      { key: 'email', label: 'Email', sortable: false },
      { key: 'phone', label: 'Phone', sortable: false },
    ],
    teachers: [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'email', label: 'Email', sortable: false },
      { key: 'phone', label: 'Phone', sortable: false },
    ],
    classes: [
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'teacher', label: 'Teacher', sortable: true },
      { key: 'grade', label: 'Grade', sortable: true },
      { key: 'section', label: 'Section', sortable: true },
      { key: 'time', label: 'Time', sortable: false },
    ],
    grades: [
      { key: 'studentName', label: 'Student Name', sortable: true },
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'score', label: 'Score', sortable: true },
      { key: 'grade', label: 'Grade', sortable: true },
    ],
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    };
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === data.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(data.map(item => item.id));
    }
  };
  const renderCell = (item, key) => {
    const value = item[key];

    if (activeTab === 'grades' && key === 'grade') {
      const colorMap = {
        'A+': 'bg-green-100 text-green-800',
        'A': 'bg-green-100 text-green-800',
        'B+': 'bg-blue-100 text-blue-800',
        'B': 'bg-blue-100 text-blue-800',
        'C': 'bg-yellow-100 text-yellow-800',
        'D': 'bg-orange-100 text-orange-800',
        'F': 'bg-red-100 text-red-800',
      };
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorMap[value] || 'bg-gray-100 text-gray-800'}`}>
          {value}
        </span>
      );
    }

    if (key === 'score') {
      return (
        <div className="flex items-center gap-2">
          <span className="font-medium">{value}</span>
          <div className="w-20 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                value >= 90 ? 'bg-green-500' : 
                value >= 75 ? 'bg-blue-500' : 
                value >= 60 ? 'bg-yellow-500' : 
                'bg-red-500'
              }`}
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      );
    }

    return value;
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <Eye className="text-gray-400" size={32} />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No data found</h3>
        <p className="text-gray-500">Get started by adding a new {activeTab.slice(0, -1)}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {selectedRows.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
          <span className="text-sm font-medium text-blue-900">
            {selectedRows.length} item{selectedRows.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm bg-white border border-blue-300 text-blue-700 rounded hover:bg-blue-50">
              Export
            </button>
            <button 
              onClick={() => {
                if (window.confirm('Delete selected items?')) {
                  selectedRows.forEach(id => onDelete(id));
                  setSelectedRows([]);
                }
              }}
              className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      )}

    
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
        
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={selectedRows.length === data.length}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
              </th>

              {headers[activeTab].map((header) => (
                <th
                  key={header.key}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                >
                  {header.sortable ? (
                    <button
                      onClick={() => handleSort(header.key)}
                      className="flex items-center gap-1 hover:text-gray-900"
                    >
                      {header.label}
                      {sortConfig.key === header.key && (
                        sortConfig.direction === 'asc' ? 
                          <ChevronUp size={14} /> : 
                          <ChevronDown size={14} />
                      )}
                    </button>
                  ) : (
                    header.label
                  )}
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((item, index) => (
              <tr 
                key={item.id} 
                className={`hover:bg-gray-50 transition-colors ${
                  selectedRows.includes(item.id) ? 'bg-blue-50' : ''
                } ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              >
                {/* Checkbox */}
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(item.id)}
                    onChange={() => handleSelectRow(item.id)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </td>

                {/* Data cells */}
                {headers[activeTab].map((header) => (
                  <td key={header.key} className="px-4 py-3 text-sm text-gray-900">
                    {header.key === 'name' || header.key === 'studentName' ? (
                      <span className="font-medium">{renderCell(item, header.key)}</span>
                    ) : (
                      renderCell(item, header.key)
                    )}
                  </td>
                ))}

                {/* Actions */}
                <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    {onView && (
                      <button
                        onClick={() => onView(item)}
                        className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this item?')) {
                          onDelete(item.id);
                        }
                      }}
                      className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          Showing {data.length} {data.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
    </div>
  );
};
