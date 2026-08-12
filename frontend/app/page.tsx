'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, 
  Users, 
  Database, 
  CheckSquare, 
  Clock, 
  FileText, 
  CreditCard, 
  UserCheck, 
  History, 
  Search, 
  Plus, 
  Sun, 
  Moon, 
  MoreVertical,
  X,
  CheckCircle2,
  BarChart3,
  Info
} from 'lucide-react';

interface Student {
  id: string;
  fullName: string;
  lastName: string;
  iepDue: string;
  evalDue: string;
  collaborators: string[];
  serviceTime: string;
  school: string;
}

export default function Dashboard() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Modals & Toast State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [newStudent, setNewStudent] = useState({
    fullName: '',
    lastName: '',
    iepDue: '12/01/2026',
    evalDue: '05/15/2026',
    collaborators: ['A'],
    serviceTime: '30 Mins/Wk',
    school: 'Demo School 1'
  });

  const showToast = (featureName: string) => {
    setToastMessage(`${featureName} module is currently under development.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:4000/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.fullName || !newStudent.lastName) return;

    try {
      await axios.post('http://localhost:4000/students', newStudent);
      setIsModalOpen(false);
      setNewStudent({
        fullName: '',
        lastName: '',
        iepDue: '12/01/2026',
        evalDue: '05/15/2026',
        collaborators: ['A'],
        serviceTime: '30 Mins/Wk',
        school: 'Demo School 1'
      });
      fetchStudents();
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const filteredStudents = students.filter(student =>
    student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.school.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isDark = theme === 'dark';

  return (
    <div className={`flex h-screen w-full text-sm font-sans ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <Info size={16} />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`w-64 flex flex-col border-r ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-[#1e2330] text-white border-gray-700'}`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-700/50">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center font-bold text-xs text-white">A</div>
            <span className="font-semibold text-base">AbleSpace</span>
            <span className="bg-blue-600 text-[10px] px-1.5 py-0.5 rounded font-medium">Plus</span>
          </div>
        </div>

        <div className="p-3">
          <button 
            onClick={() => showToast('Admin Panel')}
            className="w-full bg-gray-800/60 hover:bg-gray-700/60 text-gray-300 py-1.5 px-3 rounded text-xs flex items-center justify-center gap-2 border border-gray-700"
          >
            Switch to Admin
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-6 overflow-y-auto">
          <div>
            <div className="px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Capture</div>
            <div className="space-y-1">
              <button onClick={() => showToast('Calendar')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><Calendar size={16} /> Calendar</button>
              <a href="#" className="flex items-center gap-3 px-3 py-2 bg-blue-600 text-white rounded-md font-medium"><Users size={16} /> Caseload</a>
              <button onClick={() => showToast('Data')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><Database size={16} /> Data</button>
              <button onClick={() => showToast('Accommodations')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><CheckSquare size={16} /> Accommodations</button>
              <button onClick={() => showToast('Service Time')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><Clock size={16} /> Service Time</button>
            </div>
          </div>

          <div>
            <div className="px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Track</div>
            <div className="space-y-1">
              <button onClick={() => showToast('Reports')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><FileText size={16} /> Report</button>
              <button onClick={() => showToast('Billing')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><CreditCard size={16} /> Billing</button>
              <button onClick={() => showToast('Collaborators')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><UserCheck size={16} /> Collaborators</button>
              <button onClick={() => showToast('History')} className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 rounded-md hover:bg-gray-800/50 text-left"><History size={16} /> History</button>
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className={`h-14 border-b flex items-center justify-between px-6 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
          <h1 className="text-lg font-semibold">Caseload</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg border flex items-center gap-2 ${isDark ? 'border-gray-700 bg-gray-800 text-yellow-400' : 'border-gray-200 bg-gray-100 text-gray-700'}`}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              <span className="text-xs font-medium">{isDark ? 'Light' : 'Dark'}</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">AW</div>
          </div>
        </header>

        {/* Bar */}
        <div className={`p-4 border-b flex flex-wrap items-center justify-between gap-4 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className="flex items-center gap-6">
            <button className="font-semibold border-b-2 border-blue-600 pb-1 text-blue-600">Students ({students.length})</button>
            <button onClick={() => showToast('Groups')} className="text-gray-500 hover:text-gray-700 pb-1">Groups (0)</button>
            <button onClick={() => showToast('Unassigned Students')} className="text-gray-500 hover:text-gray-700 pb-1">Unassigned (0)</button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-9 pr-4 py-1.5 rounded-md border text-xs w-64 outline-none ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-50 border-gray-200'}`}
              />
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 shadow-sm"
            >
              <Plus size={15} /> Add Student
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto p-4">
          <div className={`border rounded-lg overflow-hidden shadow-sm ${isDark ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading student data from NestJS API...</div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`border-b text-xs font-medium text-gray-500 uppercase ${isDark ? 'bg-gray-800/50 border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
                    <th className="p-3 w-10"><input type="checkbox" className="rounded" /></th>
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Last Name</th>
                    <th className="p-3">IEP Due</th>
                    <th className="p-3">Eval Due</th>
                    <th className="p-3">Collaborators</th>
                    <th className="p-3">Service Time</th>
                    <th className="p-3">School</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className={`hover:bg-blue-50/30 transition ${isDark ? 'hover:bg-gray-800/30' : ''}`}>
                      <td className="p-3"><input type="checkbox" className="rounded" /></td>
                      <td 
                        onClick={() => setSelectedStudent(student)} 
                        className="p-3 font-medium text-blue-600 cursor-pointer hover:underline"
                      >
                        {student.fullName}
                      </td>
                      <td className="p-3 text-gray-500">{student.lastName}</td>
                      <td className="p-3">{student.iepDue}</td>
                      <td className="p-3">{student.evalDue}</td>
                      <td className="p-3">
                        <div className="flex -space-x-1">
                          {student.collaborators.map((c, i) => (
                            <div key={i} className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center font-bold border border-white">
                              {c}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 text-gray-600">{student.serviceTime}</td>
                      <td className="p-3 text-gray-600">{student.school}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => setSelectedStudent(student)}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 px-3 py-1 rounded text-xs font-medium"
                          >
                            Take Data
                          </button>
                          <button onClick={() => showToast('Student Actions')} className="text-gray-400 hover:text-gray-600 p-1">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>

      {/* Take Data Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-lg p-6 shadow-xl ${isDark ? 'bg-gray-900 text-white border border-gray-800' : 'bg-white text-gray-800'}`}>
            <div className="flex justify-between items-start border-b pb-3 mb-4">
              <div>
                <h3 className="font-bold text-lg text-blue-600">{selectedStudent.fullName}</h3>
                <p className="text-xs text-gray-500">{selectedStudent.school} • IEP Due: {selectedStudent.iepDue}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-3 rounded-md bg-blue-50 dark:bg-gray-800 border border-blue-100 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="text-blue-600" size={18} />
                  <div>
                    <div className="text-xs font-semibold">Service Goal Progress</div>
                    <div className="text-[11px] text-gray-500">{selectedStudent.serviceTime} Logged</div>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded font-bold">ACTIVE</span>
              </div>

              <div>
                <h4 className="text-xs font-semibold mb-2 text-gray-400 uppercase">IEP Goals Data Collection</h4>
                <div className="space-y-2">
                  <div className="p-2.5 border rounded-md flex items-center justify-between text-xs dark:border-gray-800">
                    <span>Goal 1: Speech & Communication Accuracy</span>
                    <button onClick={() => showToast('Data Logging')} className="bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-medium flex items-center gap-1">
                      <CheckCircle2 size={12} /> Record Trial
                    </button>
                  </div>
                  <div className="p-2.5 border rounded-md flex items-center justify-between text-xs dark:border-gray-800">
                    <span>Goal 2: Motor Skills & Writing Task</span>
                    <button onClick={() => showToast('Data Logging')} className="bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-medium flex items-center gap-1">
                      <CheckCircle2 size={12} /> Record Trial
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-1.5 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 text-xs rounded-md font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-md rounded-lg p-6 shadow-xl ${isDark ? 'bg-gray-900 text-white border border-gray-800' : 'bg-white text-gray-800'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Add New Student</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Nicola Tesla"
                  value={newStudent.fullName}
                  onChange={(e) => setNewStudent({ ...newStudent, fullName: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md text-xs outline-none ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Last Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Tesla"
                  value={newStudent.lastName}
                  onChange={(e) => setNewStudent({ ...newStudent, lastName: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md text-xs outline-none ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">School</label>
                <input 
                  type="text" 
                  value={newStudent.school}
                  onChange={(e) => setNewStudent({ ...newStudent, school: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md text-xs outline-none ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded-md text-xs text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-medium"
                >
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}