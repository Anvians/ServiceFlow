import { CircleCheck, Inbox } from 'lucide-react';
import { useLocation } from 'react-router';
import Button from '../components/ui/Button.jsx';

// The booking form navigates here with { booking } after the API accepts it.
export default function BookingConfirmation() {
  const booking = useLocation().state?.booking;
  const Icon = booking ? CircleCheck : Inbox;

  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <Icon aria-hidden="true" className="mx-auto size-12 text-brand-600" />
      <h1 className="mt-4 text-2xl">
        {booking ? 'Booking request received' : 'No booking to show'}
      </h1>
      <p className="mt-2">
        {booking
          ? `Your request for ${booking.serviceName} is awaiting confirmation.`
          : 'This page appears after you submit a booking request.'}
      </p>
      <Button to={booking ? '/my-bookings' : '/services'} className="mt-6">
        {booking ? 'View my bookings' : 'Browse services'}
      </Button>
    </div>
  );
}
