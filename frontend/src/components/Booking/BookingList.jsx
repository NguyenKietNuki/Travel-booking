// frontend/src/components/Booking/BookingList.jsx

import React, { useState, useEffect } from 'react';
import BookingTourItem from "./BookingTourItem"; 
import BookingFlightItem from "./BookingFlightItem";
import BookingHotelItem from "./BookingHotelItem";
import { getBookingsByUserId } from '../../services/bookingService'; // Giả sử path là đúng
import { useCurrentUser } from '../../hooks/useCurrentUser';

// Hàm chọn component con dựa trên loại booking (type)
const getBookingComponent = (type) => {
    switch (type) {
        case 'Tour':
            return BookingTourItem; 
        case 'Flight':
            return BookingFlightItem; 
        case 'Hotel':
            return BookingHotelItem; 
        default:
            return ({ booking }) => 
                <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                    Lỗi: Loại booking "{booking.type}" không xác định.
                </div>;
    }
};

export default function BookingList() {
    // 1. Khởi tạo State
    const { currentUser } = useCurrentUser(); // Lấy thông tin người dùng hiện tại
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Lấy dữ liệu Booking từ API
    useEffect(() => {
        // Chỉ fetch nếu có người dùng đăng nhập và có ID
        if (currentUser && currentUser.id) {
            setLoading(true);
            setError(null);

            const fetchBookings = async () => {
                try {
                    // Gọi API với ID của người dùng hiện tại
                    // API endpoint: GET /api/bookings/user/{userId}
                    const response = await getBookingsByUserId(currentUser.id);
                    setBookings(response.data); // Giả sử axios trả về data trong response.data
                } catch (err) {
                    console.error("Lỗi khi tải Booking:", err);
                    setError("Không thể tải lịch sử đặt dịch vụ. Vui lòng thử lại.");
                } finally {
                    setLoading(false);
                }
            };
            fetchBookings();
        } else if (!currentUser) {
             setLoading(false);
             // Tùy chọn: thiết lập lỗi nếu không đăng nhập (nếu component này không được bảo vệ)
             // setError("Vui lòng đăng nhập để xem lịch sử đặt dịch vụ.");
        }
    }, [currentUser]); // Dependency: Chạy lại khi currentUser thay đổi

    // 3. Hiển thị trạng thái Loading
    if (loading) {
        return (
            <div className="w-full md:w-1/2 p-4 md:pl-8">
                <h3 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Lịch sử Đặt dịch vụ</h3>
                <div className="p-4 text-center">Đang tải lịch sử đặt dịch vụ...</div>
            </div>
        );
    }

    // 4. Hiển thị lỗi
    if (error) {
        return (
            <div className="w-full md:w-1/2 p-4 md:pl-8">
                <h3 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Lịch sử Đặt dịch vụ</h3>
                <div className="p-4 bg-red-100 border border-red-200 rounded-lg text-red-700">
                    <p className="font-semibold">{error}</p>
                </div>
            </div>
        );
    }
    
    // 5. Hiển thị khi không có booking
    if (!bookings || bookings.length === 0) {
        return (
            <div className="w-full md:w-1/2 p-4 md:pl-8">
                <h3 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Lịch sử Đặt dịch vụ</h3>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                    <p className="text-gray-600">Bạn chưa có đặt dịch vụ nào.</p>
                </div>
            </div>
        );
    }
    
    // 6. Hiển thị danh sách Booking
    return (
        <div className="w-full md:w-1/2 p-4 md:pl-8"> 
            <h3 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Lịch sử Đặt dịch vụ</h3>
            
            <div className="space-y-4">
                {bookings.map((booking) => {
                    const SpecificBookingComponent = getBookingComponent(booking.type);
                    
                    return (
                        <SpecificBookingComponent 
                            key={booking.id} 
                            booking={booking} 
                        /> 
                    );
                })}
            </div>
        </div>
    );
}