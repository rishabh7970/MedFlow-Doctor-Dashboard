import React, { useState } from 'react';
import { TestTube, Plus, Search, Filter, Eye, Download, Calendar, User } from 'lucide-react';

// Define the LabResult interface
interface LabResult {
  id: string;
  patient: {
    firstName: string;
    lastName: string;
    patientId: string;
  };
  doctor: {
    name: string;
    specialization: string;
  };
  testName: string;
  testType: 'blood' | 'urine' | 'imaging' | 'biopsy' | 'other';
  results: Array<{
    parameter: string;
    value: string;
    unit: string;
    referenceRange: string;
    status: 'normal' | 'abnormal' | 'critical';
  }>;
  summary: string;
  recommendations?: string;
  testDate: string;
  reportDate: string;
  status: 'pending' | 'completed' | 'reviewed';
}

// AddResultModal Component
const AddResultModal: React.FC<{ onClose: () => void; onAdd: (result: LabResult) => void }> = ({ onClose, onAdd }) => {
  const [newResult, setNewResult] = useState<Omit<LabResult, 'id' | 'status' | 'reportDate'>>({
    patient: { firstName: '', lastName: '', patientId: '' },
    doctor: { name: '', specialization: '' },
    testName: '',
    testType: 'blood',
    results: [],
    summary: '',
    recommendations: '',
    testDate: new Date().toISOString().split('T')[0],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setNewResult(prev => ({
        ...prev,
        [parent]: { ...prev[parent as 'patient' | 'doctor'], [child]: value }
      }));
    } else {
      setNewResult(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newResultWithDefaults: LabResult = {
      ...newResult as LabResult,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      reportDate: new Date().toISOString().split('T')[0],
      results: [
        { parameter: 'N/A', value: 'N/A', unit: '', referenceRange: '', status: 'normal' }
      ]
    };
    onAdd(newResultWithDefaults);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Add Lab Result</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Patient First Name</label>
              <input type="text" name="patient.firstName" value={newResult.patient.firstName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Amit" required />
            </div>
            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Patient Last Name</label>
              <input type="text" name="patient.lastName" value={newResult.patient.lastName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Sharma" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID</label>
            <input type="text" name="patient.patientId" value={newResult.patient.patientId} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g., PAT004" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
            <input type="text" name="testName" value={newResult.testName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Liver Function Test" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Test Type</label>
            <select name="testType" value={newResult.testType} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required>
              <option value="blood">Blood</option>
              <option value="urine">Urine</option>
              <option value="imaging">Imaging</option>
              <option value="biopsy">Biopsy</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Test Date</label>
            <input type="date" name="testDate" value={newResult.testDate} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
            <textarea name="summary" value={newResult.summary} onChange={handleInputChange} rows={3} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Provide a summary of the results" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Recommendations (Optional)</label>
            <textarea name="recommendations" value={newResult.recommendations} onChange={handleInputChange} rows={2} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Repeat test in 3 months" />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Add Result
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


const LabResults: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [labResults, setLabResults] = useState<LabResult[]>([
    {
      id: '1',
      patient: {
        firstName: 'Rohit',
        lastName: 'Sharma',
        patientId: 'PAT001'
      },
      doctor: {
        name: 'Dr. Ananya Rao',
        specialization: 'Cardiology'
      },
      testName: 'Complete Blood Count (CBC)',
      testType: 'blood',
      results: [
        {
          parameter: 'White Blood Cells',
          value: '7.2',
          unit: 'K/µL',
          referenceRange: '4.0-10.0',
          status: 'normal'
        },
        {
          parameter: 'Red Blood Cells',
          value: '4.8',
          unit: 'M/µL',
          referenceRange: '4.2-5.4',
          status: 'normal'
        },
        {
          parameter: 'Hemoglobin',
          value: '14.2',
          unit: 'g/dL',
          referenceRange: '13.5-17.5',
          status: 'normal'
        },
        {
          parameter: 'Platelets',
          value: '320',
          unit: 'K/µL',
          referenceRange: '150-450',
          status: 'normal'
        }
      ],
      summary: 'Complete blood count shows normal values across all parameters.',
      recommendations: 'Continue current treatment plan. Repeat CBC in 3 months.',
      testDate: '2024-01-20',
      reportDate: '2024-01-21',
      status: 'completed'
    },
    {
      id: '2',
      patient: {
        firstName: 'Pooja',
        lastName: 'Patel',
        patientId: 'PAT002'
      },
      doctor: {
        name: 'Dr. Vikram Singh',
        specialization: 'Endocrinology'
      },
      testName: 'Lipid Panel',
      testType: 'blood',
      results: [
        {
          parameter: 'Total Cholesterol',
          value: '240',
          unit: 'mg/dL',
          referenceRange: '<200',
          status: 'abnormal'
        },
        {
          parameter: 'LDL Cholesterol',
          value: '160',
          unit: 'mg/dL',
          referenceRange: '<100',
          status: 'abnormal'
        },
        {
          parameter: 'HDL Cholesterol',
          value: '45',
          unit: 'mg/dL',
          referenceRange: '>40',
          status: 'normal'
        },
        {
          parameter: 'Triglycerides',
          value: '180',
          unit: 'mg/dL',
          referenceRange: '<150',
          status: 'abnormal'
        }
      ],
      summary: 'Lipid panel shows elevated cholesterol and triglyceride levels.',
      recommendations: 'Dietary modifications recommended. Consider statin therapy. Recheck in 6 weeks.',
      testDate: '2024-01-18',
      reportDate: '2024-01-19',
      status: 'reviewed'
    },
    {
      id: '3',
      patient: {
        firstName: 'Amit',
        lastName: 'Kumar',
        patientId: 'PAT003'
      },
      doctor: {
        name: 'Dr. Sneha Shah',
        specialization: 'Orthopedics'
      },
      testName: 'Knee X-Ray',
      testType: 'imaging',
      results: [
        {
          parameter: 'Joint Space',
          value: 'Narrowed',
          unit: '',
          referenceRange: 'Normal',
          status: 'abnormal'
        },
        {
          parameter: 'Bone Alignment',
          value: 'Normal',
          unit: '',
          referenceRange: 'Normal',
          status: 'normal'
        }
      ],
      summary: 'X-ray shows mild osteoarthritic changes in the right knee.',
      recommendations: 'Physical therapy recommended. Consider anti-inflammatory medication.',
      testDate: '2024-01-22',
      reportDate: '2024-01-22',
      status: 'completed'
    }
  ]);

  const handleAddResult = (newResult: LabResult) => {
    setLabResults(prevResults => [...prevResults, newResult]);
  };

  const filteredResults = labResults.filter(result => {
    const matchesSearch = 
      result.patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.testName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || result.status === statusFilter;
    const matchesType = typeFilter === 'all' || result.testType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'reviewed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getResultStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600';
      case 'abnormal':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'blood':
        return '🩸';
      case 'urine':
        return '🧪';
      case 'imaging':
        return '📷';
      case 'biopsy':
        return '🔬';
      default:
        return '⚕️';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lab Results</h1>
          <p className="text-gray-600 mt-1">View and manage patient laboratory results</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Result</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search patients, tests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="reviewed">Reviewed</option>
              </select>
            </div>
          </div>
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="blood">Blood Tests</option>
              <option value="urine">Urine Tests</option>
              <option value="imaging">Imaging</option>
              <option value="biopsy">Biopsy</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredResults.map((result) => (
          <div
            key={result.id}
            onClick={() => setSelectedResult(result)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(result.testType)}</div>
                <div>
                  <p className="font-medium text-gray-900">
                    {result.patient.firstName} {result.patient.lastName}
                  </p>
                  <p className="text-sm text-gray-500">{result.patient.patientId}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                {result.status}
              </span>
            </div>

            {/* Test Info */}
            <div className="mb-4">
              <h3 className="font-medium text-gray-900 mb-1">{result.testName}</h3>
              <p className="text-sm text-gray-600 capitalize">{result.testType} test</p>
            </div>

            {/* Key Results Preview */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Key Results</p>
              <div className="space-y-1">
                {result.results.slice(0, 2).map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{item.parameter}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-900">{item.value} {item.unit}</span>
                      <span className={`text-xs font-medium ${getResultStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
                {result.results.length > 2 && (
                  <p className="text-xs text-gray-500 text-center">
                    +{result.results.length - 2} more parameter{result.results.length - 2 !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="mb-4">
              <p className="text-sm text-gray-700 line-clamp-2">{result.summary}</p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(result.testDate).toLocaleDateString()}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedResult(result);
                  }}
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button className="text-gray-600 hover:text-gray-800 transition-colors">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Result Detail Modal */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Lab Result Details</h2>
                <button
                  onClick={() => setSelectedResult(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Patient and Test Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Patient Information</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="text-gray-900">
                        {selectedResult.patient.firstName} {selectedResult.patient.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Patient ID</p>
                      <p className="text-gray-900">{selectedResult.patient.patientId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Ordered by</p>
                      <p className="text-gray-900">{selectedResult.doctor.name}</p>
                      <p className="text-sm text-gray-500">{selectedResult.doctor.specialization}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Test Information</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-500">Test Name</p>
                      <p className="text-gray-900">{selectedResult.testName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Test Type</p>
                      <p className="text-gray-900 capitalize">{selectedResult.testType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Test Date</p>
                      <p className="text-gray-900">{new Date(selectedResult.testDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Report Date</p>
                      <p className="text-gray-900">{new Date(selectedResult.reportDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Table */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Test Results</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Parameter
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Result
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Reference Range
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedResult.results.map((result, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {result.parameter}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {result.value} {result.unit}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {result.referenceRange}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              result.status === 'normal' ? 'bg-green-100 text-green-800' :
                              result.status === 'abnormal' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {result.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary and Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Summary</h3>
                  <p className="text-gray-700">{selectedResult.summary}</p>
                </div>
                {selectedResult.recommendations && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Recommendations</h3>
                    <p className="text-gray-700">{selectedResult.recommendations}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedResult(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Mark as Reviewed
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Result Modal */}
      {showAddModal && <AddResultModal onClose={() => setShowAddModal(false)} onAdd={handleAddResult} />}

      {/* Empty State */}
      {filteredResults.length === 0 && (
        <div className="text-center py-12">
          <TestTube className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No lab results found</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default LabResults;