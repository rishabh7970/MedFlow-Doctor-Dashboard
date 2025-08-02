import React, { useState } from 'react';
import { Pill, Plus, Search, Filter, Calendar, User, FileText, X } from 'lucide-react';

interface Prescription {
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
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }>;
  diagnosis: string;
  issuedDate: string;
  expiryDate: string;
  status: 'active' | 'completed' | 'cancelled';
}

const NewPrescriptionModal: React.FC<{ onClose: () => void; onAdd: (newPrescription: Prescription) => void }> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    patientFirstName: '',
    patientLastName: '',
    patientId: '',
    doctorName: '',
    doctorSpecialization: '',
    diagnosis: '',
    issuedDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMedicationChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newMedications = [...medications];
    newMedications[index] = { ...newMedications[index], [name]: value };
    setMedications(newMedications);
  };

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const removeMedication = (index: number) => {
    const newMedications = medications.filter((_, i) => i !== index);
    setMedications(newMedications);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newPrescription: Prescription = {
      id: Date.now().toString(), // Unique ID based on timestamp
      patient: {
        firstName: formData.patientFirstName,
        lastName: formData.patientLastName,
        patientId: formData.patientId,
      },
      doctor: {
        name: formData.doctorName,
        specialization: formData.doctorSpecialization,
      },
      medications,
      diagnosis: formData.diagnosis,
      issuedDate: formData.issuedDate,
      expiryDate: formData.expiryDate,
      status: 'active',
    };

    onAdd(newPrescription);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">New Prescription</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient First Name</label>
                <input type="text" name="patientFirstName" value={formData.patientFirstName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Last Name</label>
                <input type="text" name="patientLastName" value={formData.patientLastName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID</label>
                <input type="text" name="patientId" value={formData.patientId} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis</label>
                <input type="text" name="diagnosis" value={formData.diagnosis} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issued Date</label>
                <input type="date" name="issuedDate" value={formData.issuedDate} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Medications</h3>
              {medications.map((med, index) => (
                <div key={index} className="space-y-2 mb-4 p-4 border border-gray-200 rounded-lg bg-white">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-gray-800">Medication {index + 1}</h4>
                    {medications.length > 1 && (
                      <button type="button" onClick={() => removeMedication(index)} className="text-red-600 hover:text-red-800">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <input type="text" name="name" value={med.name} onChange={(e) => handleMedicationChange(index, e)} placeholder="Medication Name" className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="dosage" value={med.dosage} onChange={(e) => handleMedicationChange(index, e)} placeholder="Dosage (e.g., 10mg)" className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    <input type="text" name="frequency" value={med.frequency} onChange={(e) => handleMedicationChange(index, e)} placeholder="Frequency (e.g., Once daily)" className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    <input type="text" name="duration" value={med.duration} onChange={(e) => handleMedicationChange(index, e)} placeholder="Duration (e.g., 30 days)" className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                  </div>
                  <textarea name="instructions" value={med.instructions} onChange={(e) => handleMedicationChange(index, e)} rows={2} placeholder="Instructions" className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                </div>
              ))}
              <button type="button" onClick={addMedication} className="w-full text-blue-600 border border-dashed border-blue-300 rounded-lg py-2 mt-2 hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add Medication</span>
              </button>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Create Prescription
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const Prescriptions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    {
      id: '1',
      patient: {
        firstName: 'Anil',
        lastName: 'Sharma',
        patientId: 'PAT001'
      },
      doctor: {
        name: 'Dr. Kavita Desai',
        specialization: 'Cardiology'
      },
      medications: [
        {
          name: 'Lisinopril',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food in the morning'
        },
        {
          name: 'Aspirin',
          dosage: '81mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food to reduce stomach irritation'
        }
      ],
      diagnosis: 'Hypertension',
      issuedDate: '2024-01-20',
      expiryDate: '2024-02-20',
      status: 'active'
    },
    {
      id: '2',
      patient: {
        firstName: 'Priya',
        lastName: 'Singh',
        patientId: 'PAT002'
      },
      doctor: {
        name: 'Dr. Rajiv Gupta',
        specialization: 'Pediatrics'
      },
      medications: [
        {
          name: 'Amoxicillin',
          dosage: '250mg',
          frequency: 'Three times daily',
          duration: '10 days',
          instructions: 'Complete full course even if feeling better'
        }
      ],
      diagnosis: 'Strep Throat',
      issuedDate: '2024-01-18',
      expiryDate: '2024-01-28',
      status: 'completed'
    },
    {
      id: '3',
      patient: {
        firstName: 'Rahul',
        lastName: 'Jain',
        patientId: 'PAT003'
      },
      doctor: {
        name: 'Dr. Neha Verma',
        specialization: 'Orthopedics'
      },
      medications: [
        {
          name: 'Ibuprofen',
          dosage: '400mg',
          frequency: 'Three times daily',
          duration: '7 days',
          instructions: 'Take with food. Do not exceed recommended dose'
        },
        {
          name: 'Muscle Relaxant',
          dosage: '5mg',
          frequency: 'Twice daily',
          duration: '14 days',
          instructions: 'May cause drowsiness. Avoid driving'
        }
      ],
      diagnosis: 'Lower back strain',
      issuedDate: '2024-01-22',
      expiryDate: '2024-02-05',
      status: 'active'
    }
  ]);

  const handleAddPrescription = (newPrescription: Prescription) => {
    setPrescriptions(prevPrescriptions => [...prevPrescriptions, newPrescription]);
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = 
      prescription.patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.medications.some(med => med.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || prescription.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Prescriptions</h1>
          <p className="text-gray-600 mt-1">Manage patient prescriptions and medications</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Prescription</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search prescriptions, patients, medications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Prescriptions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPrescriptions.map((prescription) => (
          <div
            key={prescription.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedPrescription(prescription)}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Pill className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {prescription.patient.firstName} {prescription.patient.lastName}
                  </p>
                  <p className="text-sm text-gray-500">{prescription.patient.patientId}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(prescription.status)}`}>
                {prescription.status}
              </span>
            </div>

            {/* Diagnosis */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700">Diagnosis</p>
              <p className="text-gray-900">{prescription.diagnosis}</p>
            </div>

            {/* Medications */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Medications ({prescription.medications.length})</p>
              <div className="space-y-2">
                {prescription.medications.slice(0, 2).map((medication, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900 text-sm">{medication.name}</p>
                      <p className="text-xs text-gray-500">{medication.dosage}</p>
                    </div>
                    <p className="text-xs text-gray-600">{medication.frequency} • {medication.duration}</p>
                  </div>
                ))}
                {prescription.medications.length > 2 && (
                  <p className="text-xs text-gray-500 text-center">
                    +{prescription.medications.length - 2} more medication{prescription.medications.length - 2 !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(prescription.issuedDate).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                {prescription.doctor.name}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prescription Detail Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Prescription Details</h2>
                <button
                  onClick={() => setSelectedPrescription(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Patient Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Patient</p>
                    <p className="text-gray-900">
                      {selectedPrescription.patient.firstName} {selectedPrescription.patient.lastName}
                    </p>
                    <p className="text-sm text-gray-500">{selectedPrescription.patient.patientId}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Prescribed by</p>
                    <p className="text-gray-900">{selectedPrescription.doctor.name}</p>
                    <p className="text-sm text-gray-500">{selectedPrescription.doctor.specialization}</p>
                  </div>
                </div>
              </div>

              {/* Prescription Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm font-medium text-gray-700">Diagnosis</p>
                  <p className="text-gray-900">{selectedPrescription.diagnosis}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Status</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedPrescription.status)}`}>
                    {selectedPrescription.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Issued Date</p>
                  <p className="text-gray-900">{new Date(selectedPrescription.issuedDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Expiry Date</p>
                  <p className="text-gray-900">{new Date(selectedPrescription.expiryDate).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Medications */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Medications</h3>
                <div className="space-y-4">
                  {selectedPrescription.medications.map((medication, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{medication.name}</h4>
                        <span className="text-sm text-gray-500">{medication.dosage}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Frequency</p>
                          <p className="text-gray-900">{medication.frequency}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="text-gray-900">{medication.duration}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-gray-500 text-sm">Instructions</p>
                        <p className="text-gray-900 text-sm">{medication.instructions}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedPrescription(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Prescription Modal */}
      {showAddModal && <NewPrescriptionModal onClose={() => setShowAddModal(false)} onAdd={handleAddPrescription} />}

      {/* Empty State */}
      {filteredPrescriptions.length === 0 && (
        <div className="text-center py-12">
          <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No prescriptions found</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;