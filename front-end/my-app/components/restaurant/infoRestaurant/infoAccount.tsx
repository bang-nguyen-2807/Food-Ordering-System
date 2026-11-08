"use client";

import Modal from "@/components/modal/modal";
import {
  getInfoUserInRestaurant,
  updateInfoUser,
} from "@/features/restaurant/infoUserInRestaurant/infoUserInRestaurantSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Mail, Phone, UserRound } from "lucide-react";
import ChangePassword from "./changePassword";

export default function InfoAccount({ UserId }: { UserId: string }) {
  const dispatch = useDispatch<AppDispatch>();
  const { infoUser } = useSelector(
    (state: RootState) => state.infoUserInRestaurant,
  );
  const [openModalUpdateInfoUser, setOpenModalUpdateInfoUser] = useState<boolean>(false); // use when open modal update info user
  const [FullName, setFullName] = useState<string>("");
  const [NumberPhone, setNumberPhone] = useState<string>("");
  const [Email, setEmail] = useState<string>("");

  const handleOpenModalUpdateInfoUser = () => {
    const currentInfoUser = infoUser[0];
    if (currentInfoUser) {
      setFullName(currentInfoUser.FullName);
      setNumberPhone(currentInfoUser.NumberPhone);
      setEmail(currentInfoUser.Email);
    }
    setOpenModalUpdateInfoUser(true);
  };

  const handleClickUpdateInfoUser = async () => {// perform(thực hiện) update info user when click button
    try {
      await dispatch(updateInfoUser({ UserId, FullName, NumberPhone, Email })).unwrap();
      await dispatch(getInfoUserInRestaurant(UserId)).unwrap();
      alert("Cập nhật thông tin người dùng thành công");
      setFullName("");
      setNumberPhone("");
      setEmail("");
      setOpenModalUpdateInfoUser(false);
    } catch(err) {
      console.error("Error updating user info:", err);
      alert("Có lỗi xảy ra khi cập nhật thông tin người dùng");
    } 
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 p-5 sm:p-6">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-gray-900">Thông tin tài khoản</h3>
          <p className="mt-1 text-sm font-medium text-gray-500">Thông tin cá nhân của bạn</p>
        </div>
        <button
          onClick={handleOpenModalUpdateInfoUser}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200/80 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-600"
        >
          <Edit3 className="h-4 w-4" />
          <span className="hidden sm:inline">Chỉnh sửa</span>
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
        {infoUser.map((info, index) => (
          <div key={index} className="contents">
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                <UserRound className="h-4 w-4 text-orange-400" />
                <span>Họ và tên</span>
              </div>
              <p className="break-words text-sm font-bold text-gray-900">{info.FullName}</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                <Phone className="h-4 w-4 text-orange-400" />
                <span>Số điện thoại</span>
              </div>
              <p className="break-words text-sm font-bold text-gray-900">{info.NumberPhone}</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                <Mail className="h-4 w-4 text-orange-400" />
                <span>Email</span>
              </div>
              <p className="break-words text-sm font-bold text-gray-900">{info.Email}</p>
            </div>
            <ChangePassword UserId={UserId} />
          </div>
        ))}
      </div>
      <Modal
        isOpen={openModalUpdateInfoUser}
        onClose={() => setOpenModalUpdateInfoUser(false)}
        title="Cập nhật thông tin tài khoản"
        description="Chỉnh sửa thông tin liên hệ của tài khoản"
        maxWidth="md"
        >
          <div className="mt-2 flex flex-col gap-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
              Họ và tên
            </label>
            <input
              type="text"
              placeholder="Họ và tên"
              value={FullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
              Số điện thoại
            </label>
            <input
              type="text"
              placeholder="Số điện thoại"
              value={NumberPhone}
              onChange={(e) => setNumberPhone(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
            <div className="mt-2 flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                onClick={() => setOpenModalUpdateInfoUser(false)}
                className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleClickUpdateInfoUser}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:from-orange-600 hover:to-amber-600"
              >
                Lưu thay đổi
              </button>
            </div>
          </div>
        </Modal>
    </div>
  );
}
