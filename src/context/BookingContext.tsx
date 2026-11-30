"use client";

import React, { createContext, useContext, useState } from "react";
import { Service } from "../types/salon";

interface BookingContextType {
  selectedServices: Service[];
  toggleService: (service: Service) => void;
  clearBooking: () => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleService = (service: Service) => {
    setSelectedServices((prev) =>
      prev.find((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const clearBooking = () => setSelectedServices([]);

  return (
    <BookingContext.Provider
      value={{ selectedServices, toggleService, clearBooking, isDrawerOpen, setIsDrawerOpen }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within a BookingProvider");
  return context;
}