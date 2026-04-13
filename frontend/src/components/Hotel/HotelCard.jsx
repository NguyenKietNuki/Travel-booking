import React from "react";
import { Link } from "react-router-dom";

export default function HotelCard({hotel}){
    const firstImage = hotel.images?.length > 0 ? hotel.images[0].imgUrl : null;

    return (
        <Link to={`/hotels/${hotel.id}`}>
            <div className="h-[463px] bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
                <div className="relative">
                    <img 
                        className="w-full h-48 object-cover" 
                        src={
          firstImage
            ? `http://localhost:8080/uploads/${firstImage}`
            : "/no-image.png"  
        } 
                        alt={hotel.name} 
                    />
                </div>
                <div className="p-4 px-2">
                    <h3 className="text-lg font-bold text-gray-800 mb-2 min-h-[50px] line-clamp-2 transition">
                        {hotel.name}
                    </h3>
                    <div className="text-sm text-gray-600 space-y-1">
                        <p>
                            {hotel.description}
                        </p>
                        <p>
                            <span className="font-semibold">Địa điểm:</span> {hotel.location}
                        </p>
                        <p>
                            <span className="font-semibold text-red-600">Còn:</span> {hotel.availableRooms} phòng
                        </p>
                    </div>
                </div>
                <div className="p-4 bg-gray-50 border-t">
                    <button 
                        className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition"
                        onClick={() => console.log('Đặt tour', hotel.id)} // Logic đặt tour
                    >
                        Đặt ngay
                    </button>
                </div>
            </div>
        </Link>
    )
}