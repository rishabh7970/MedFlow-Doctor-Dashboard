import React, { useState } from 'react';
import { Calendar, Clock, Plus, Filter, Search, User, Phone, X, Edit, Trash2 } from 'lucide-react';

interface Appointment {
  id: string;
  patient: {
    id: string;
    firstName: string;
    lastName: string;
    patientId: string;
    phone: string;
  };
  doctor: {
    id: string;
    name: string;
    specialization: string;
  };
  appointmentDate: string;
  startTime: string;
  endTime: string;
  type: string;
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
}

// Separate component for the scheduling/editing modal
const ScheduleAppointmentModal: React.FC<{
  onClose: () => void;
  onSave: (newAppointment: Appointment) => void;
  existingAppointment?: Appointment;
}> = ({ onClose, onSave, existingAppointment }) => {
  const [formData, setFormData] = useState({
    patientFirstName: existingAppointment?.patient.firstName || '',
    patientLastName: existingAppointment?.patient.lastName || '',
    patientId: existingAppointment?.patient.patientId || '',
    patientPhone: existingAppointment?.patient.phone || '',
    doctorName: existingAppointment?.doctor.name || '',
    doctorSpecialization: existingAppointment?.doctor.specialization || '',
    appointmentDate: existingAppointment?.appointmentDate || new Date().toISOString().split('T')[0],
    startTime: existingAppointment?.startTime || '09:00',
    endTime: existingAppointment?.endTime || '09:30',
    type: existingAppointment?.type || 'consultation',
    reason: existingAppointment?.reason || '',
    notes: existingAppointment?.notes || '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAppointment: Appointment = {
      id: existingAppointment?.id || Date.now().toString(),
      patient: {
        id: formData.patientId,
        firstName: formData.patientFirstName,
        lastName: formData.patientLastName,
        patientId: formData.patientId,
        phone: formData.patientPhone,
      },
      doctor: {
        id: existingAppointment?.doctor.id || '1',
        name: formData.doctorName,
        specialization: formData.doctorSpecialization,
      },
      appointmentDate: formData.appointmentDate,
      startTime: formData.startTime,
      endTime: formData.endTime,
      type: formData.type,
      status: existingAppointment?.status || 'scheduled',
      reason: formData.reason,
      notes: formData.notes,
    };
    onSave(newAppointment);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{existingAppointment ? 'Edit Appointment' : 'Schedule New Appointment'}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Phone</label>
                <input type="tel" name="patientPhone" value={formData.patientPhone} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Name</label>
                <input type="text" name="doctorName" value={formData.doctorName} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Specialization</label>
                <input type="text" name="doctorSpecialization" value={formData.doctorSpecialization} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input type="time" name="startTime" value={formData.startTime} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input type="time" name="endTime" value={formData.endTime} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Appointment Type</label>
              <select name="type" value={formData.type} onChange={handleInputChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required>
                <option value="consultation">Consultation</option>
                <option value="follow-up">Follow-up</option>
                <option value="procedure">Procedure</option>
                <option value="emergency">Emergency</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Appointment</label>
              <textarea name="reason" value={formData.reason} onChange={handleInputChange} rows={2} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
              <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows={2} className="block w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                {existingAppointment ? 'Save Changes' : 'Schedule Appointment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Component for viewing appointment details
const AppointmentDetailModal: React.FC<{
  onClose: () => void;
  appointment: Appointment;
  onEdit: (appointment: Appointment) => void;
  onCheckIn: (id: string) => void;
}> = ({ onClose, appointment, onEdit, onCheckIn }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-gray-100 text-gray-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no-show': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'follow-up': return 'bg-green-50 text-green-700 border-green-200';
      case 'procedure': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'emergency': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Appointment Details</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-medium text-lg">
                      {appointment.patient.firstName.charAt(0)}{appointment.patient.lastName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-gray-900">{appointment.patient.firstName} {appointment.patient.lastName}</h3>
                    <p className="text-sm text-gray-500">{appointment.patient.patientId}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                  {appointment.status.replace('-', ' ')}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <p className="text-gray-500">Phone</p>
                  <p>{appointment.patient.phone}</p>
                </div>
                <div>
                  <p className="text-gray-500">Doctor</p>
                  <p>{appointment.doctor.name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Specialization</p>
                  <p>{appointment.doctor.specialization}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date</p>
                  <p>{new Date(appointment.appointmentDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Time</p>
                  <p>{appointment.startTime} - {appointment.endTime}</p>
                </div>
                <div>
                  <p className="text-gray-500">Type</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(appointment.type)}`}>
                    {appointment.type}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Reason for Appointment</h3>
              <p className="text-gray-700">{appointment.reason}</p>
            </div>
            
            {appointment.notes && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                <p className="text-gray-700">{appointment.notes}</p>
              </div>
            )}
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Close
              </button>
              {appointment.status === 'scheduled' && (
                <button
                  onClick={() => {
                    onCheckIn(appointment.id);
                    onClose();
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Check In
                </button>
              )}
              <button
                onClick={() => {
                  onEdit(appointment);
                  onClose();
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const Appointments: React.FC = () => {
  const today = new Date();
  const todayISO = today.toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(todayISO);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [appointmentToEdit, setAppointmentToEdit] = useState<Appointment | undefined>(undefined);

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      patient: {
        id: '1',
        firstName: 'Amit',
        lastName: 'Patel',
        patientId: 'PAT001',
        phone: '+91 98765 43210'
      },
      doctor: {
        id: '1',
        name: 'Dr. Priya Sharma',
        specialization: 'Cardiology'
      },
      appointmentDate: todayISO,
      startTime: '09:00',
      endTime: '09:30',
      type: 'consultation',
      status: 'confirmed',
      reason: 'Routine cardiac checkup',
      notes: 'Patient reports occasional chest discomfort'
    },
    {
      id: '2',
      patient: {
        id: '2',
        firstName: 'Sonia',
        lastName: 'Verma',
        patientId: 'PAT002',
        phone: '+91 98123 45678'
      },
      doctor: {
        id: '2',
        name: 'Dr. Alok Gupta',
        specialization: 'Pediatrics'
      },
      appointmentDate: todayISO,
      startTime: '10:30',
      endTime: '11:00',
      type: 'follow-up',
      status: 'scheduled',
      reason: 'Post-vaccination follow-up'
    },
    {
      id: '3',
      patient: {
        id: '3',
        firstName: 'Vikram',
        lastName: 'Joshi',
        patientId: 'PAT003',
        phone: '+91 99887 76655'
      },
      doctor: {
        id: '3',
        name: 'Dr. Neha Singh',
        specialization: 'Orthopedics'
      },
      appointmentDate: todayISO,
      startTime: '11:15',
      endTime: '11:45',
      type: 'procedure',
      status: 'scheduled',
      reason: 'Knee injection'
    },
    {
      id: '4',
      patient: {
        id: '4',
        firstName: 'Anjali',
        lastName: 'Rao',
        patientId: 'PAT004',
        phone: '+91 90000 11111'
      },
      doctor: {
        id: '1',
        name: 'Dr. Priya Sharma',
        specialization: 'Cardiology'
      },
      appointmentDate: '2025-08-01', // A past appointment for context
      startTime: '14:00',
      endTime: '14:30',
      type: 'consultation',
      status: 'completed',
      reason: 'Blood pressure monitoring'
    }
  ]);

  const handleSaveAppointment = (newAppointment: Appointment) => {
    if (newAppointment.id) {
      setAppointments(prev => prev.map(app => app.id === newAppointment.id ? newAppointment : app));
    } else {
      setAppointments(prev => [...prev, { ...newAppointment, id: Date.now().toString() }]);
    }
  };

  const handleCheckIn = (id: string) => {
    setAppointments(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'in-progress' } : app))
    );
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesDate = appointment.appointmentDate === selectedDate;
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    const matchesSearch = 
      appointment.patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.reason.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesDate && matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-gray-100 text-gray-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no-show': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'follow-up': return 'bg-green-50 text-green-700 border-green-200';
      case 'procedure': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'emergency': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage and schedule patient appointments</p>
        </div>
        <button
          onClick={() => {
            setAppointmentToEdit(undefined);
            setShowScheduleModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Schedule Appointment</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="confirmed">Confirmed</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no-show">No Show</option>
              </select>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by patient name, ID, or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Appointments for {new Date(selectedDate).toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {filteredAppointments.length} appointment{filteredAppointments.length !== 1 ? 's' : ''} found
          </p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredAppointments.length === 0 ? (
            <div className="p-12 text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No appointments found for this date</p>
              <p className="text-gray-400 text-sm mt-2">Try selecting a different date or adjusting your filters</p>
            </div>
          ) : (
            filteredAppointments.map((appointment) => (
              <div key={appointment.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-sm">
                          {appointment.patient.firstName.charAt(0)}{appointment.patient.lastName.charAt(0)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <p className="text-lg font-medium text-gray-900">
                          {appointment.patient.firstName} {appointment.patient.lastName}
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(appointment.type)}`}>
                          {appointment.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {appointment.patient.patientId}
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {appointment.patient.phone}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {appointment.startTime} - {appointment.endTime}
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Reason:</span> {appointment.reason}
                        </p>
                        <p className="text-sm text-gray-500">
                          <span className="font-medium">Doctor:</span> {appointment.doctor.name} ({appointment.doctor.specialization})
                        </p>
                        {appointment.notes && (
                          <p className="text-sm text-gray-500 mt-1">
                            <span className="font-medium">Notes:</span> {appointment.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status.replace('-', ' ')}
                    </span>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedAppointment(appointment);
                          setShowViewModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => {
                          setAppointmentToEdit(appointment);
                          setShowScheduleModal(true);
                        }}
                        className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                      >
                        Edit
                      </button>
                      {appointment.status === 'scheduled' && (
                        <button
                          onClick={() => handleCheckIn(appointment.id)}
                          className="text-green-600 hover:text-green-900 text-sm font-medium transition-colors"
                        >
                          Check In
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      {showScheduleModal && (
        <ScheduleAppointmentModal 
          onClose={() => setShowScheduleModal(false)}
          onSave={handleSaveAppointment}
          existingAppointment={appointmentToEdit}
        />
      )}
      
      {showViewModal && selectedAppointment && (
        <AppointmentDetailModal
          onClose={() => setShowViewModal(false)}
          appointment={selectedAppointment}
          onEdit={() => {
            setShowViewModal(false);
            setAppointmentToEdit(selectedAppointment);
            setShowScheduleModal(true);
          }}
          onCheckIn={handleCheckIn}
        />
      )}
    </div>
  );
};

export default Appointments;