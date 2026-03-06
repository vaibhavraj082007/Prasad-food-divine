import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useAuth } from '../../context/AuthContext';

export const CalendarView = ({ bookings, onDateClick }) => {
  const { demoBookingDate, demoBookingHall, pendingApproval, isApproved } = useAuth();
  const [globalAvailability, setGlobalAvailability] = useState({});

  useEffect(() => {
    const fetchAvailability = () => {
      const stored = localStorage.getItem('globalAvailabilityData');
      if (stored) {
        setGlobalAvailability(JSON.parse(stored));
      }
    };
    fetchAvailability();
    window.addEventListener('globalAvailabilityUpdated', fetchAvailability);
    return () => window.removeEventListener('globalAvailabilityUpdated', fetchAvailability);
  }, []);

  // Format bookings for FullCalendar
  let events = bookings.map(booking => {
    let backgroundColor = '';
    let borderColor = '';
    let textColor = '';

    if (booking.status === 'Blocked') {
      backgroundColor = '#F3F4F6'; // Gray-100
      borderColor = '#D1D5DB'; // Gray-300
      textColor = '#6B7280'; // Gray-500
    } else if (booking.status === 'Confirmed') {
      // bg-gold/10 and border-gold
      backgroundColor = 'rgba(212, 175, 55, 0.1)';
      borderColor = '#D4AF37';
      textColor = '#3D1E0B';
    } else if (booking.status === 'Pending') {
      // Light Gold
      backgroundColor = '#FEF3C7';
      borderColor = '#FCD34D';
      textColor = '#92400E';
    } else {
      backgroundColor = booking.hall_name === 'Hall A' ? '#3D1E0B' : booking.hall_name === 'Hall B' ? '#D4AF37' : '#E6DCCF';
      borderColor = booking.hall_name === 'Hall A' ? '#D4AF37' : 'transparent';
      textColor = booking.hall_name === 'Hall C' ? '#3D1E0B' : '#FAF5EF';
    }

    return {
      id: booking.id,
      title: `${booking.hall_name === 'All Halls' ? '' : booking.hall_name + ': '}${booking.event_name}`,
      start: booking.event_date,
      allDay: true,
      backgroundColor,
      borderColor,
      textColor,
      extendedProps: { ...booking }
    };
  });

  // Poller for real-time sync
  const [localIsApproved, setLocalIsApproved] = useState(isApproved);
  useEffect(() => {
    const check = () => {
      setLocalIsApproved(localStorage.getItem('bookingStatus') === 'approved' || localStorage.getItem('isManagerApproved') === 'true');
    };
    const interval = setInterval(check, 2000);
    return () => clearInterval(interval);
  }, []);

  const activeApproval = isApproved || localIsApproved;

  // Inject Customer Demo Booking
  if (demoBookingDate) {
    if (pendingApproval && !activeApproval) {
      events.push({
        id: 'demo_pending',
        title: `[PENDING] ${demoBookingHall} - Customer Req`,
        start: demoBookingDate,
        allDay: true,
        backgroundColor: '#FDE047', // Yellow
        borderColor: '#EAB308',
        textColor: '#713F12',
        extendedProps: { status: 'Pending Approval' }
      });
    } else if (activeApproval) {
      events.push({
        id: 'demo_booked',
        title: `[BOOKED] ${demoBookingHall} - Confirmed`,
        start: demoBookingDate,
        allDay: true,
        backgroundColor: '#EF4444', // Red
        borderColor: '#DC2626',
        textColor: '#FFFFFF',
        extendedProps: { status: 'Approved' }
      });
    }
  }

  // Inject Global Custom Override Blocks
  Object.keys(globalAvailability).forEach(branchName => {
    const custom = globalAvailability[branchName];
    if (custom && custom.status !== 'AVAILABLE') {
      events.push({
        id: `override_${branchName.replace(/\s+/g, '')}`,
        title: `[${custom.status}] ${branchName}`,
        start: new Date().toISOString().split('T')[0], // Start today by default
        end: custom.untilDate ? new Date(new Date(custom.untilDate).getTime() + 86400000).toISOString().split('T')[0] : undefined, // +1 day for exclusive end boundary in FullCalendar
        allDay: true,
        backgroundColor: custom.status === 'BOOKED' ? '#FEE2E2' : '#FEF3C7',
        borderColor: custom.status === 'BOOKED' ? '#EF4444' : '#F59E0B',
        textColor: custom.status === 'BOOKED' ? '#991B1B' : '#92400E',
        extendedProps: { status: 'Override Block' }
      });
    }
  });

  return (
    <div className="p-4 h-full flex flex-col border border-rich-gold/5 rounded-[2rem] bg-white calendar-custom-theme">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,dayGridWeek'
        }}
        events={events}
        dateClick={(info) => onDateClick(info.dateStr)}
        height="100%"
        contentHeight="auto"
        aspectRatio={1.5}
        eventDisplay="block"
        eventClick={(info) => onDateClick(info.event.startStr)}
      />

      {/* Custom Styles for FullCalendar to match PRASAD FOOD DIVINE Theme */}
      <style>{`
        .calendar-custom-theme .fc {
          --fc-border-color: rgba(212, 175, 55, 0.1);
          --fc-button-bg-color: #3D1E0B;
          --fc-button-border-color: #3D1E0B;
          --fc-button-hover-bg-color: #D4AF37;
          --fc-button-hover-border-color: #D4AF37;
          --fc-button-active-bg-color: #D4AF37;
          --fc-button-active-border-color: #D4AF37;
          --fc-today-bg-color: rgba(212, 175, 55, 0.05);
          --fc-page-bg-color: #FAF5EF;
          color: #3D1E0B;
          font-family: 'Outfit', sans-serif;
        }
        .calendar-custom-theme .fc-toolbar-title {
          font-family: 'Cinzel', serif;
          font-weight: 700;
          font-size: 1.25rem !important;
          color: #3D1E0B;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .calendar-custom-theme .fc-button {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-radius: 12px !important;
          padding: 8px 16px !important;
          transition: all 0.3s ease;
        }
        .calendar-custom-theme .fc-button:focus {
           box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1) !important;
        }
        .calendar-custom-theme .fc-col-header-cell {
          background: #FAF5EF;
          padding: 12px 0;
          border-bottom: 2px solid rgba(212, 175, 55, 0.1);
        }
        .calendar-custom-theme .fc-col-header-cell-cushion {
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #D4AF37;
          text-transform: uppercase;
        }
        .calendar-custom-theme .fc-daygrid-day-number {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 12px;
          color: #3D1E0B;
          opacity: 0.6;
        }
        .calendar-custom-theme .fc-event {
          border-radius: 10px;
          padding: 4px 8px;
          font-size: 0.7rem;
          font-weight: 600;
          margin-bottom: 3px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .calendar-custom-theme .fc-event:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(61, 30, 11, 0.15);
          z-index: 10;
        }
        .calendar-custom-theme .fc-day-today {
          background: rgba(212, 175, 55, 0.03) !important;
        }
      `}</style>
    </div>
  );
};
