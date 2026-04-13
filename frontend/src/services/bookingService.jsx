import axiosAuth from './axiosAuth';
import axios from "axios";

// bookingService.jsx
export const bookTour = async (bookingData) => {
     const res = await axiosAuth.post("/bookings", bookingData);
     return res.data;
};

export const createMoMoPayment = async (bookingId) => {
     const token = sessionStorage.getItem("authToken"); // <- thêm dòng này
     const res = await axiosAuth.post(
          `/momo/create?bookingId=${bookingId}`,
          {},
          {
               headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
               },
          }
     );
     return res.data;
};


const API = axios.create({
    baseURL: "http://localhost:8080/api/bookings",
});

export const createBooking = (data) => API.post("", data);
export const updateBooking = (id_booking, data) => API.put(`/${id_booking}`, data);
export const getBookingById = (id_booking) => API.get(`/${id_booking}`);
export const getBookingsByUserId = (userId) => API.get(`/user/${userId}`);
export const deleteBooking = (id_booking) => API.delete(`/${id_booking}`);
export const countBookings = () => API.get("/count");





