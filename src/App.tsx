import React, { useState } from 'react';
import { ViewMode, ServiceItem, Booking, CartItem, Merchant } from './types';
import { INITIAL_SERVICES, PRIMARY_MERCHANT, INITIAL_BOOKINGS } from './data/mockData';
import { TopNavBar } from './components/layout/TopNavBar';
import { Footer } from './components/layout/Footer';
import { MarketplaceHomeView } from './components/views/MarketplaceHomeView';
import { CategoriesListingView } from './components/views/CategoriesListingView';
import { ServiceDetailView } from './components/views/ServiceDetailView';
import { MerchantProfileView } from './components/views/MerchantProfileView';
import { MerchantOnboardingView } from './components/views/MerchantOnboardingView';
import { MerchantDashboardView } from './components/views/MerchantDashboardView';
import { MerchantScheduleView } from './components/views/MerchantScheduleView';
import { CustomerAccountView } from './components/views/CustomerAccountView';
import { CheckoutView } from './components/views/CheckoutView';
import { BookingConfirmationModal } from './components/modals/BookingConfirmationModal';
import { NewServiceModal } from './components/modals/NewServiceModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { NotificationDrawer } from './components/modals/NotificationDrawer';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('categories');
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [merchant, setMerchant] = useState<Merchant>(PRIMARY_MERCHANT);
  const [selectedService, setSelectedService] = useState<ServiceItem>(INITIAL_SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState('Oct 24, 2024');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      service: INITIAL_SERVICES[0],
      selectedDate: 'Oct 24, 2024',
      selectedTime: '10:00 AM',
      address: '123 Corporate Blvd, Suite 400, Seattle, WA'
    }
  ]);

  // Modal and Drawer States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isNewServiceModalOpen, setIsNewServiceModalOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Navigation & Action Handlers
  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
    setCurrentView('service_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookNow = (service: ServiceItem, date?: string, time?: string) => {
    setSelectedService(service);
    if (date) setSelectedDate(date);
    if (time) setSelectedTime(time);

    // Add to cart state as active selected item
    const newItem: CartItem = {
      service,
      selectedDate: date || 'Oct 24, 2024',
      selectedTime: time || '10:00 AM',
      address: '123 Corporate Blvd, Suite 400, Seattle, WA'
    };

    setCartItems((prev) => [newItem, ...prev.filter((i) => i.service.id !== service.id)]);
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmCheckoutBooking = (bookingDetails: any) => {
    const newBooking: Booking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: 'Alex Morgan',
      customerInitials: 'AM',
      customerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChPMhIwuzlLv_UC4mP8XwrhF-Rkf2MU9FvCwYN4Qypjgp4o8DzY95jtV4dm40XTttBclPI8PG8llT0BWkoStiHdmljxahY6sZSOSRZJdWnyqaSCGpXyYvq9RiDmodopk8mHSzTVeVHdBjer-Y9NgyJ08_pbvt08FaC61LRJIzGwyfVIU3UJVAHoMw7OFdqckbx_DdjR61d38lqxn9LbABpPgmXJTIc9pT-q2Ikytao7ouXmGcIbB0R',
      customerPhone: '+1 (555) 892-104',
      serviceId: bookingDetails.serviceId,
      serviceTitle: bookingDetails.serviceTitle,
      merchantId: bookingDetails.merchantId,
      merchantName: bookingDetails.merchantName,
      date: bookingDetails.date,
      timeSlot: bookingDetails.timeSlot,
      duration: '2 Hours',
      amount: bookingDetails.amount,
      status: 'Confirmed',
      address: bookingDetails.address,
      createdAt: new Date().toISOString()
    };

    setBookings((prev) => [newBooking, ...prev]);
    setConfirmedBooking(newBooking);
    // Remove from cart
    setCartItems([]);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const handleAddNewService = (newService: ServiceItem) => {
    setServices((prev) => [newService, ...prev]);
    setMerchant((prev) => ({
      ...prev,
      services: [newService, ...prev.services]
    }));
  };

  const handleOnboardingComplete = (data: any) => {
    setMerchant((prev) => ({
      ...prev,
      name: data.businessName || prev.name,
      description: data.description || prev.description,
      category: data.category || prev.category,
      phone: data.phone || prev.phone,
      email: data.email || prev.email,
      radiusMiles: data.radiusMiles || prev.radiusMiles
    }));
    setCurrentView('merchant_dashboard');
  };

  const isMerchantPortal =
    currentView === 'merchant_dashboard' || currentView === 'merchant_schedule';

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Shared Top Navigation Bar */}
      <TopNavBar
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Screen Views Render */}
      <div className="flex-1 flex flex-col w-full">
        {currentView === 'marketplace' && (
          <MarketplaceHomeView
            services={services}
            onSelectService={handleSelectService}
            onBookNow={(s) => handleBookNow(s)}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'categories' && (
          <CategoriesListingView
            services={services}
            onSelectService={handleSelectService}
            onBookNow={(s) => handleBookNow(s)}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'service_detail' && (
          <ServiceDetailView
            service={selectedService}
            onBookService={(s, d, t) => handleBookNow(s, d, t)}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'merchant_profile' && (
          <MerchantProfileView
            merchant={merchant}
            onSelectService={handleSelectService}
            onBookService={(s) => handleBookNow(s)}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'merchant_onboarding' && (
          <MerchantOnboardingView
            onComplete={handleOnboardingComplete}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'merchant_dashboard' && (
          <MerchantDashboardView
            bookings={bookings}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onNavigate={setCurrentView}
            onOpenNewServiceModal={() => setIsNewServiceModalOpen(true)}
          />
        )}

        {currentView === 'merchant_schedule' && (
          <MerchantScheduleView
            bookings={bookings}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onNavigate={setCurrentView}
            onOpenNewServiceModal={() => setIsNewServiceModalOpen(true)}
          />
        )}

        {currentView === 'customer_account' && (
          <CustomerAccountView
            bookings={bookings}
            onNavigate={setCurrentView}
            onSelectService={handleSelectService}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            service={selectedService}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onConfirmBooking={handleConfirmCheckoutBooking}
            onNavigate={setCurrentView}
          />
        )}
      </div>

      {/* Shared Footer (hidden in merchant portal mode for maximum dashboard workspace) */}
      {!isMerchantPortal && <Footer onNavigate={setCurrentView} />}

      {/* Slide-out Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={(idx) =>
          setCartItems((prev) => prev.filter((_, i) => i !== idx))
        }
        onProceedToCheckout={() => setCurrentView('checkout')}
        onNavigate={setCurrentView}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <NewServiceModal
        isOpen={isNewServiceModalOpen}
        onClose={() => setIsNewServiceModalOpen(false)}
        onAddService={handleAddNewService}
      />

      <BookingConfirmationModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
        onNavigate={setCurrentView}
      />
    </div>
  );
};

export default App;
