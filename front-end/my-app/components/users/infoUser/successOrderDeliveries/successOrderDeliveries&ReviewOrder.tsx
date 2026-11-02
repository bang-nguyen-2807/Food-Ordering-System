"use client"
import React, { useState } from "react";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { addReviewItems } from "@/features/users/desOrderItems/desOrderItemsSlice";
import { Star, CheckCircle2, Utensils, Calendar, ChevronDown, ChevronUp } from "lucide-react";

interface ReviewSuccessOrderProps {
    sectionRef?: React.RefObject<HTMLDivElement | null>;
}

export default function ReviewSuccessOrder({ sectionRef }: ReviewSuccessOrderProps) {
    const dispatch = useDispatch<AppDispatch>();
    const { orderCompleteShipment } = useSelector((state: RootState) => state.infoUser);
    const { loading: loadingReview } = useSelector((state: RootState) => state.desOrderItems);
    const { user } = useSelector((state: RootState) => state.login);
    const UserId = user?.UserId;

    const [showAll, setShowAll] = useState<boolean>(false);
    const [openModalReview, setOpenModalReview] = useState<{
        UserId: string;
        MenuItemId: string;
        OrderId: string;
        foodName: string;
        imageUrl?: string;
    } | null>(null);

    const [StarReview, setStarReview] = useState<number>(0);
    const [TextReview, setTextReview] = useState<string>("");
    const [ImageUrl, setImageUrl] = useState<string>("");

    const handleOpenReviewModal = (item: {
        MenuItemId: string;
        OrderId: string;
        NameMenuItems: string;
        ImageUrl?: string;
    }) => {
        setOpenModalReview({
            UserId: String(UserId),
            MenuItemId: String(item.MenuItemId),
            OrderId: String(item.OrderId),
            foodName: String(item.NameMenuItems),
            imageUrl: item.ImageUrl,
        });
        setStarReview(0);
        setTextReview("");
        setImageUrl(item.ImageUrl || "");
    };

    // handle click add review order
    const handleAddReview = async () => {
        if (!openModalReview) return;
        try {
            await dispatch(addReviewItems({
                UserId: String(UserId),
                OrderId: String(openModalReview.OrderId),
                MenuItemId: String(openModalReview.MenuItemId),
                TextReview: TextReview.trim(),
                StarReview: StarReview,
                ImageUrl: ImageUrl
            })).unwrap();

            setOpenModalReview(null);
            setTextReview("");
            setStarReview(0);
            setImageUrl("");
            alert("Đánh giá thành công!");
        } catch (err: any) {
            console.error(err);
            alert(err || "Không thể gửi đánh giá lúc này, vui lòng thử lại!");
        }
    };

    return (
        <div ref={sectionRef} className="scroll-mt-6 bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100/80">
            {/* Header đồng bộ với các Card khác */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                        Đơn hàng đã giao & Đánh giá
                    </h3>
                    {orderCompleteShipment && orderCompleteShipment.length > 0 && (
                        <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full border border-green-100">
                            {orderCompleteShipment.length} món
                        </span>
                    )}
                </div>
                <p className="text-xs text-gray-400 font-medium">
                    Đánh giá món ăn bạn đã thưởng thức để hoàn tất trải nghiệm
                </p>
            </div>

            {/* Danh sách món ăn hoặc Empty State */}
            {!orderCompleteShipment || orderCompleteShipment.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-gray-100 rounded-2xl">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-500 flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-gray-600 font-bold">Chưa có món ăn nào từ đơn đã giao</p>
                    <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                        Khi đơn hàng được giao thành công, các món ăn bạn đã mua sẽ xuất hiện tại đây để đánh giá.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-3.5">
                    {(showAll ? orderCompleteShipment : orderCompleteShipment.slice(0, 2)).map((item, index) => (
                        <div
                            key={`${item.OrderId}-${item.MenuItemId}-${index}`}
                            className="p-4 sm:p-5 rounded-2xl border border-gray-100 hover:border-orange-200 bg-white hover:bg-orange-50/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                        >
                            <div className="flex items-center gap-4 min-w-0">
                                {/* Ảnh hoặc Icon món */}
                                <div className="w-14 h-14 rounded-2xl bg-orange-50 overflow-hidden flex-shrink-0 flex items-center justify-center border border-orange-100/60 shadow-2xs">
                                    {item.ImageUrl ? (
                                        <img
                                            src={item.ImageUrl}
                                            alt={item.NameMenuItems}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                        />
                                    ) : (
                                        <Utensils className="w-6 h-6 text-orange-500" />
                                    )}
                                </div>

                                {/* Thông tin món */}
                                <div className="min-w-0">
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate group-hover:text-orange-600 transition-colors">
                                        {item.NameMenuItems}
                                    </h4>
                                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-1 flex-wrap">
                                        <span>
                                            Mã đơn: <strong className="text-orange-600 font-semibold">PG{item.OrderId}</strong>
                                        </span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                            {new Date(item.CreatedAt).toLocaleDateString("vi-VN", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                            })}
                                        </span>
                                        {item.Price !== undefined && item.Price !== null && (
                                            <>
                                                <span>•</span>
                                                <span className="font-semibold text-gray-700">
                                                    {Number(item.Price).toLocaleString()}đ
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Nút hành động Viết đánh giá */}
                            <button
                                onClick={() => handleOpenReviewModal(item)}
                                className="px-4 py-2.5 text-xs sm:text-sm font-bold text-orange-600 bg-orange-50 hover:bg-orange-500 hover:text-white rounded-xl border border-orange-200/80 transition-all cursor-pointer flex items-center justify-center gap-2 flex-shrink-0 shadow-2xs hover:shadow-md hover:shadow-orange-500/20 active:scale-95"
                            >
                                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                <span>Viết đánh giá</span>
                            </button>
                        </div>
                    ))}

                    {/* Nút Xem tất cả / Thu gọn */}
                    {orderCompleteShipment.length > 2 && (
                        <div className="flex justify-center pt-2">
                            <button
                                type="button"
                                onClick={() => setShowAll(!showAll)}
                                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-orange-600 bg-orange-50 hover:bg-orange-100/80 active:scale-95 transition-all cursor-pointer flex items-center gap-2 border border-orange-200/60 shadow-2xs group"
                            >
                                <span>{showAll ? "Thu gọn danh sách" : `Xem tất cả (${orderCompleteShipment.length} món)`}</span>
                                {showAll ? (
                                    <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                                ) : (
                                    <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                                )}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* giao diện modal review items giống deliveries */}
            {openModalReview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-base font-bold text-gray-900">
                            Đánh giá món: <span className="text-orange-500">{openModalReview.foodName}</span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">Mã đơn hàng: #{openModalReview.OrderId}</p>

                        {/* Chọn số sao (1 đến 5 sao) */}
                        <div className="flex items-center justify-center gap-2 my-5">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setStarReview(s)}
                                    className="p-1 hover:scale-110 transition cursor-pointer"
                                >
                                    <Star className={`w-7 h-7 ${s <= StarReview ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                                </button>
                            ))}
                        </div>

                        {/* Nhập nội dung nhận xét */}
                        <textarea
                            rows={3}
                            value={TextReview}
                            onChange={(e) => setTextReview(e.target.value)}
                            placeholder="Món ăn có vừa khẩu vị của bạn không? Hãy chia sẻ cảm nhận nhé..."
                            className="w-full p-3 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-orange-500"
                        />

                        {/* Nút hành động */}
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                onClick={() => setOpenModalReview(null)}
                                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer transition"
                            >
                                Đóng
                            </button>
                            <button
                                type="button"
                                disabled={loadingReview}
                                onClick={handleAddReview}
                                className="px-5 py-2 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20 disabled:opacity-50 cursor-pointer transition flex items-center gap-1.5"
                            >
                                {loadingReview ? "Đang gửi..." : "Gửi đánh giá"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}