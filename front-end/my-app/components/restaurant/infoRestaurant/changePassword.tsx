"use client"
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { useState } from "react";
import { changePassword } from "@/features/restaurant/infoUserInRestaurant/infoUserInRestaurantSlice";
import Modal from "@/components/modal/modal";
export default function ChangePassword({UserId } : {UserId : string}) {
    const dispatch = useDispatch<AppDispatch>();
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [openModal, setOpenModal] = useState(false);
    const handleChangePassword = async()=>{
        try{
            await dispatch(changePassword({ UserId, oldPassword, newPassword })).unwrap();
            alert("Đổi mật khẩu thành công");
            setOldPassword("");
            setNewPassword("");
            setOpenModal(false);
        }catch(error){
            setOldPassword("");
            setNewPassword("");
            alert(error);
        }
    }
    return(
        <>
            <div className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-orange-50/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold tracking-[0.2em] text-gray-900">••••••</p>
                    <button
                        onClick={() => setOpenModal(true)}
                            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-orange-500 px-2.5 py-2 text-xs font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
                    >
                        Đổi mật khẩu
                    </button>
                </div>
            </div>
            <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                title="Đổi mật khẩu"
                description="Cập nhật mật khẩu mới cho tài khoản của bạn"
                maxWidth="md"
            >
                <div className="mt-2 flex flex-col gap-4">
                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">
                            Mật khẩu cũ
                        </label>
                        <input
                            type="password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            placeholder="Nhập mật khẩu cũ"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">
                            Mật khẩu mới
                        </label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Nhập mật khẩu mới"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                        />
                    </div>
                    <div className="mt-2 flex justify-end gap-3 border-t border-gray-100 pt-4">
                        <button
                            onClick={() => setOpenModal(false)}
                            className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                        >
                            Hủy
                        </button>
                        <button
                            onClick={handleChangePassword}
                            className="cursor-pointer rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:from-orange-600 hover:to-amber-600"
                        >
                            Lưu thay đổi
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    )
}