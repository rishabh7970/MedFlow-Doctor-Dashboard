import React, { useState, useEffect } from 'react';
import { Users, Calendar, TestTube, FileText, Activity, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  pendingLabResults: number;
  activePrescriptions: number;
}

interface RecentAppointment {
  id: string;
  patient: {
    firstName: string;
    lastName: string;
    patientId: string;
  };
  startTime: string;
  status: 'confirmed' | 'in-progress' | 'scheduled';
  reason: string;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 1234,
    todayAppointments: 18,
    pendingLabResults: 7,
    activePrescriptions: 142
  });

  const [recentAppointments] = useState<RecentAppointment[]>([
    {
      id: '1',
      patient: { firstName: 'Rohan', lastName: 'Mehta', patientId: 'PAT001' },
      startTime: '09:00',
      status: 'confirmed',
      reason: 'Routine Checkup'
    },
    {
      id: '2',
      patient: { firstName: 'Priya', lastName: 'Singh', patientId: 'PAT002' },
      startTime: '10:30',
      status: 'in-progress',
      reason: 'Follow-up'
    },
    {
      id: '3',
      patient: { firstName: 'Amit', lastName: 'Sharma', patientId: 'PAT003' },
      startTime: '11:15',
      status: 'scheduled',
      reason: 'Consultation'
    }
  ]);

  // Simulating a data update
  useEffect(() => {
    // You could fetch data from an API here
    const fetchData = async () => {
      // For this example, we'll just set some updated stats after a delay
      setTimeout(() => {
        setStats({
          totalPatients: 1251,
          todayAppointments: 21,
          pendingLabResults: 5,
          activePrescriptions: 145
        });
      }, 2000);
    };

    fetchData();
  }, []);

  const appointmentData = [
    { name: 'Mon', appointments: 12 },
    { name: 'Tue', appointments: 19 },
    { name: 'Wed', appointments: 15 },
    { name: 'Thu', appointments: 22 },
    { name: 'Fri', appointments: 18 },
    { name: 'Sat', appointments: 8 },
    { name: 'Sun', appointments: 5 }
  ];

  const patientGrowthData = [
    { month: 'Jan', patients: 920 },
    { month: 'Feb', patients: 985 },
    { month: 'Mar', patients: 1034 },
    { month: 'Apr', patients: 1098 },
    { month: 'May', patients: 1156 },
    { month: 'Jun', patients: 1234 }
  ];

  const statCards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients.toLocaleString(),
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'increase' as 'increase' | 'decrease'
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments.toString(),
      icon: Calendar,
      color: 'bg-green-500',
      change: '+3',
      changeType: 'increase' as 'increase' | 'decrease'
    },
    {
      title: 'Pending Lab Results',
      value: stats.pendingLabResults.toString(),
      icon: TestTube,
      color: 'bg-yellow-500',
      change: '-2',
      changeType: 'decrease' as 'increase' | 'decrease'
    },
    {
      title: 'Active Prescriptions',
      value: stats.activePrescriptions.toString(),
      icon: FileText,
      color: 'bg-purple-500',
      change: '+8%',
      changeType: 'increase' as 'increase' | 'decrease'
    }
  ];

  const getAppointmentStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'scheduled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCardClick = (title: string) => {
    console.log(`Navigating to the page for: ${title}`);
    // In a real app, you'd use react-router-dom for navigation.
    // E.g., history.push('/patients') or a Link component.
  };

  const handleAppointmentClick = (appointmentId: string) => {
    console.log(`Viewing details for appointment ID: ${appointmentId}`);
    // This would likely open a modal or navigate to a details page.
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(card.title)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className={`h-4 w-4 ${card.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`} />
                  <span className={`text-sm ml-1 ${card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                    {card.change} from last month
                  </span>
                </div>
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Appointments Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Appointments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={appointmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="appointments" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Patient Growth Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={patientGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="patients" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Today's Appointments</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div
                key={appointment.id}
                onClick={() => handleAppointmentClick(appointment.id)}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium">
                        {appointment.patient.firstName.charAt(0)}{appointment.patient.lastName.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {appointment.patient.firstName} {appointment.patient.lastName}
                    </p>
                    <p className="text-sm text-gray-500">{appointment.patient.patientId}</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">{appointment.startTime}</p>
                  <p className="text-sm text-gray-500">{appointment.reason}</p>
                </div>
                <div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAppointmentStatusColor(appointment.status)}`}>
                    {appointment.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;