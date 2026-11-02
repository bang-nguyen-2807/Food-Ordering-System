"use client"
import { AppDispatch, RootState } from "@/store/store"
import { useDispatch, useSelector } from "react-redux"
import LoadingSpinner from "@/components/spinner/loading"
import ErrorSpinner from "@/components/spinner/error"
import { getListReview , getSumReview , getCountStarReview } from "@/features/users/desOrderItems/desOrderItemsSlice";
import { useEffect } from "react";
import { useRouter } from "next/navigation"
import { fetchInfoRestaurant } from "@/features/users/infoRestaurant/infoRestaurantSlice";
import {
    Star,
    MessageCircle,
    UserRound,
    CalendarDays,
    Utensils,
    Camera,
    ChevronDown,
    ArrowLeft,
    MessageSquare,
    ShoppingBag
} from "lucide-react";
export default function DesOrderItems({restaurantId}:{restaurantId : string}){
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const {dataListReview , dataSumReview , dataCountStarReview , loading , err} = useSelector((state : RootState) => state.desOrderItems);
    const { dataRestaurant} = useSelector((state: RootState) => state.infoRestaurant);
    useEffect(()=>{
        dispatch(getListReview({RestaurantId : restaurantId , MenuItemId : ""}))
        dispatch(fetchInfoRestaurant({RestaurantId : restaurantId}))
        dispatch(getSumReview({RestaurantId : restaurantId}))
        dispatch(getCountStarReview({RestaurantId : restaurantId}))
    } , [restaurantId])
    if(loading){
        return <LoadingSpinner message="Đang tải danh sách đánh giá..." />
    }
    if(err){
        return <ErrorSpinner message={err} />
    }
    
    
    // Tính toán số sao trung bình thực tế và tổng số đánh giá
    const totalStarCount = dataCountStarReview.reduce(
        (sum, item) => sum + (Number(item.TotalReview) || 0),
        0
    );
    const weightedScore = dataCountStarReview.reduce(
        (sum, item) => sum + (Number(item.StarReview) * Number(item.TotalReview) || 0),
        0
    );
    const avgScore = totalStarCount > 0
        ? (weightedScore / totalStarCount).toFixed(1)
        : dataListReview.length > 0
        ? (dataListReview.reduce((sum, item) => sum + Number(item.StarReview), 0) / dataListReview.length).toFixed(1)
        : "5.0";
    const totalReviewsDisplay = Number(dataSumReview[0]?.SumReview) || totalStarCount || dataListReview.length;

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-800">
            {/* HERO HEADER - CÓ ĐIỂM NHẤN CAO CẤP */}
            <div
                className="relative bg-gray-900 text-white min-h-[250px] sm:min-h-[280px] flex items-end pb-8 sm:pb-10 px-6 sm:px-12 bg-cover bg-center"
                style={{
                    backgroundImage: "linear-gradient(to bottom, rgba(15,23,42,0.65) 0%, rgba(15,23,42,0.92) 100%), url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200')"
                }}
            >
                <div className="max-w-7xl mx-auto w-full space-y-4">
                    {/* HÀNG ĐIỀU HƯỚNG QUAY LẠI */}
                    <div className="flex items-center justify-between w-full">
                        <button
                            onClick={() => router.push(`/users/infoRestaurant/${restaurantId}`)}
                            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md text-white hover:text-orange-400 font-semibold text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-sm"
                        >
                            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                            <span>Quay lại thực đơn</span>
                        </button>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff5722]/20 border border-[#ff5722]/40 backdrop-blur-md text-[#ff7043] text-xs font-semibold tracking-wide">
                            <Utensils size={13} className="text-[#ff5722]" />
                            <span>Đánh giá ẩm thực</span>
                        </div>
                    </div>

                    {/* TIÊU ĐỀ ĐIỂM NHẤN */}
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold tracking-widest text-[#ff5722] uppercase">
                            <span>★ Trải nghiệm khách hàng</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white drop-shadow-md">
                            {dataRestaurant[0]?.RestaurantName || "Chi tiết Nhà Hàng"}
                        </h1>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/40 border border-white/15 backdrop-blur-md text-xs sm:text-sm text-gray-200">
                                <span className="flex items-center gap-1 text-amber-400 font-black">
                                    <Star size={15} className="fill-amber-400" />
                                    {avgScore}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-gray-500" />
                                <span className="text-gray-300 font-medium">
                                    {totalReviewsDisplay} đánh giá thực tế
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* KHU VỰC NỘI DUNG CHÍNH (GRID HÀI HÒA) */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* CỘT TRÁI (COL-SPAN-4): TỔNG QUAN ĐÁNH GIÁ - STICKY */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
                        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 shadow-[0_2px_14px_rgba(0,0,0,0.04)]">
                            {/* TIÊU ĐỀ CARD */}
                            <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-6">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#ff5722] border border-orange-100 flex items-center justify-center shrink-0">
                                        <Star size={17} className="fill-[#ff5722] text-[#ff5722]" />
                                    </div>
                                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                        Đánh giá chung
                                    </h2>
                                </div>
                                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                                    {totalReviewsDisplay} nhận xét
                                </span>
                            </div>

                            {/* KHỐI ĐIỂM TRUNG BÌNH */}
                            <div className="flex items-center gap-5 p-5 bg-gradient-to-br from-amber-50/60 to-orange-50/50 rounded-2xl border border-orange-200/60 mb-6">
                                <span className="text-5xl font-black text-slate-900 tracking-tight leading-none">
                                    {avgScore}
                                </span>

                                <div className="space-y-1">
                                    <div className="flex items-center gap-1 text-amber-400">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={18}
                                                className={
                                                    star <= Math.round(Number(avgScore))
                                                        ? "fill-amber-400 text-amber-400"
                                                        : "text-slate-200 fill-slate-200"
                                                }
                                            />
                                        ))}
                                    </div>
                                    <p className="text-xs text-slate-500 font-medium">
                                        Điểm đánh giá trung bình
                                    </p>
                                </div>
                            </div>

                            {/* BẢNG PHÂN BỔ SỐ SAO */}
                            <div className="space-y-2.5">
                                {[5, 4, 3, 2, 1].map((star) => {
                                    const starData = dataCountStarReview.find(
                                        (item) => Number(item.StarReview) === star
                                    );
                                    const total = Number(starData?.TotalReview) || 0;
                                    const percent = totalStarCount > 0
                                        ? Math.round((total / totalStarCount) * 100)
                                        : 0;

                                    return (
                                        <div
                                            key={star}
                                            className="group flex items-center gap-3 text-xs sm:text-sm py-1 px-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                                        >
                                            <span className="w-12 text-slate-600 font-semibold flex items-center gap-1">
                                                <span>{star}</span>
                                                <Star size={13} className="fill-amber-400 text-amber-400 inline" />
                                            </span>

                                            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-amber-400 to-[#ff5722] rounded-full transition-all duration-500 ease-out"
                                                    style={{ width: `${percent}%` }}
                                                />
                                            </div>

                                            <span className="w-8 text-right text-slate-500 font-medium text-xs">
                                                {total}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* CHÚ THÍCH MINH BẠCH */}
                            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>Đánh giá được xác thực sau khi giao đơn thành công</span>
                            </div>
                        </div>
                    </aside>

                    {/* CỘT PHẢI (COL-SPAN-8): DANH SÁCH ĐÁNH GIÁ TỪ KHÁCH HÀNG */}
                    <section className="lg:col-span-8 space-y-5">
                        {/* HEADER DANH SÁCH */}
                        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff5722] to-orange-400 text-white flex items-center justify-center shadow-sm shadow-[#ff5722]/20">
                                    <MessageSquare size={19} />
                                </div>
                                <div>
                                    <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                                        Nhận xét từ khách hàng
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Tổng hợp cảm nhận thực tế từ thực khách
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400 font-medium hidden sm:inline">Sắp xếp:</span>
                                <div className="relative">
                                    <select className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 pl-3.5 pr-8 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 outline-none transition cursor-pointer">
                                        <option value="newest">Mới nhất</option>
                                        <option value="oldest">Cũ nhất</option>
                                        <option value="highest">Đánh giá cao nhất</option>
                                        <option value="lowest">Đánh giá thấp nhất</option>
                                    </select>
                                    <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* DANH SÁCH FEEDBACK */}
                        <div className="space-y-4">
                            {dataListReview.length > 0 ? (
                                dataListReview.map((item, index) => {
                                    const initialLetter = item.FullName
                                        ? item.FullName.trim().charAt(0).toUpperCase()
                                        : "K";

                                    return (
                                        <article
                                            key={index}
                                            className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:border-orange-200 transition-all duration-300"
                                        >
                                            {/* HEADER REVIEW: USER + SAO */}
                                            <div className="flex items-start justify-between gap-3 mb-4">
                                                <div className="flex items-center gap-3.5">
                                                    {/* AVATAR KHÁCH HÀNG */}
                                                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#ff5722] to-amber-400 text-white font-bold text-base flex items-center justify-center shrink-0 shadow-sm shadow-[#ff5722]/20">
                                                        {initialLetter}
                                                    </div>

                                                    <div>
                                                        <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                                                            {item.FullName}
                                                        </h3>

                                                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1">
                                                            <span className="flex items-center gap-1 text-slate-500">
                                                                <CalendarDays size={12} className="text-slate-400" />
                                                                {item.CreatedAt
                                                                    ? new Date(item.CreatedAt).toLocaleDateString("vi-VN")
                                                                    : "Vừa xong"}
                                                            </span>
                                                            <span className="text-slate-300">•</span>
                                                            <span className="text-emerald-600 font-medium">
                                                                ✓ Đã mua hàng
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* SỐ SAO CỦA BÀI VIẾT */}
                                                <div className="flex items-center gap-0.5 px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-100 shrink-0">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            size={15}
                                                            className={
                                                                star <= Number(item.StarReview)
                                                                    ? "text-amber-400 fill-amber-400"
                                                                    : "text-slate-200 fill-slate-200"
                                                            }
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* NỘI DUNG NHẬN XÉT */}
                                            <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100 mb-3.5">
                                                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                                                    {item.TextReview || "Khách hàng không để lại nhận xét văn bản."}
                                                </p>
                                            </div>

                                            {/* THẺ MÓN ĂN ĐÃ MUA */}
                                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-50 text-[#ff5722] font-semibold border border-orange-200/80">
                                                    <ShoppingBag size={13} />
                                                    <span>Món: {item.NameMenuItems}</span>
                                                </div>

                                                {item.Price && (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium">
                                                        {Number(item.Price).toLocaleString("vi-VN")}đ
                                                    </span>
                                                )}
                                            </div>

                                            {/* HÌNH ẢNH MÓN ĂN (NẾU CÓ) */}
                                            {item.ImageUrl && (
                                                <div className="mt-3.5 pt-3 border-t border-slate-100">
                                                    <div className="inline-block relative rounded-xl overflow-hidden border border-slate-200/80 shadow-xs group/img">
                                                        <img
                                                            src={item.ImageUrl}
                                                            alt={item.NameMenuItems || "Ảnh món ăn"}
                                                            className="w-24 h-24 sm:w-28 sm:h-28 object-cover group-hover/img:scale-105 transition-transform duration-300 cursor-pointer"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </article>
                                    );
                                })
                            ) : (
                                /* TRẠNG THÁI CHƯA CÓ ĐÁNH GIÁ */
                                <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-xs">
                                    <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#ff5722] flex items-center justify-center mx-auto mb-4 border border-orange-100">
                                        <MessageCircle size={32} />
                                    </div>
                                    <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-1.5">
                                        Chưa có đánh giá nào
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-5 leading-relaxed">
                                        Nhà hàng hiện chưa nhận được đánh giá nào. Bạn có thể là một trong những thực khách đầu tiên chia sẻ cảm nhận!
                                    </p>
                                    <button
                                        onClick={() => router.push(`/users/infoRestaurant/${restaurantId}`)}
                                        className="px-5 py-2.5 rounded-xl bg-[#ff5722] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-orange-500/20 active:scale-95 transition cursor-pointer"
                                    >
                                        Xem thực đơn & Đặt món ngay
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}