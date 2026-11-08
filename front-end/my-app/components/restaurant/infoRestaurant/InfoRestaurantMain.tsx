import { getInfoAccountBank, getInfoUserInRestaurant, getListBank } from "@/features/restaurant/infoUserInRestaurant/infoUserInRestaurantSlice";
import InfoAccount from "./infoAccount";
import { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoadingSpinner from "@/components/spinner/loading";
import ErrorSpinner from "@/components/spinner/error";
import { Landmark, UserRound } from "lucide-react";
import VietQRCode from "./VietQR";
export default function InfoRestaurant() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, err, infoUser } = useSelector(
    (state: RootState) => state.infoUserInRestaurant,
  );
  const { user } = useSelector((state: RootState) => state.login);
  const UserId = user?.UserId as number | string;
  const [activeTab, setActiveTab] = useState<"info" | "bank">("info");
  useEffect(() => { // get info user
    if (!UserId) {
      alert("vui lòng đăng nhập");
    }
    dispatch(getInfoUserInRestaurant(String(UserId))); // get info user
    dispatch(getInfoAccountBank(String(UserId)));// get info account bank of user
    dispatch(getListBank()); // get list bank from VietQR API
  }, [dispatch, UserId]);
  if(loading){
    return <LoadingSpinner message="Đang tải thực đơn nhà hàng..." />;
  }
  if(err){
    return <ErrorSpinner message={err} />;
  }
  const currentInfoUser = infoUser[0];
  const displayName = currentInfoUser?.FullName || "Chưa cập nhật";
  const displayEmail = currentInfoUser?.Email || "Chưa cập nhật email";

  return (
    <div className="min-h-screen bg-[#F8F9FA] px-4 py-8 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div>
          <p className="text-sm font-semibold text-orange-500">Tài khoản nhà hàng</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Thông tin tài khoản
          </h1>
          <p className="mt-2 text-sm font-medium text-gray-500">
            Quản lý thông tin tài khoản của bạn.
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="w-full self-start rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm lg:w-72 lg:sticky lg:top-6">
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-tr from-amber-100 to-orange-100 shadow-md">
                <span className="text-3xl font-extrabold text-orange-500">
                  {displayName.charAt(0).toUpperCase()}
                </span>
              </div>
              <h2 className="mt-4 truncate text-lg font-bold tracking-tight text-gray-900">
                {displayName}
              </h2>
              <p className="mt-1 truncate text-xs font-medium text-gray-400">
                {displayEmail}
              </p>
              <span className="mt-3 inline-flex rounded-full border border-orange-200/60 bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-600">
                Thành viên nhà hàng
              </span>
            </div>

            <div className="my-6 h-px bg-gray-100" />
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("info")}
                className={`flex items-center gap-3 rounded-2xl p-3.5 text-left text-sm font-bold transition ${
                  activeTab === "info"
                    ? "bg-orange-50/80 text-orange-600"
                    : "text-gray-500 hover:bg-gray-50 hover:text-orange-500"
                }`}
              >
                <UserRound className={`h-5 w-5 ${activeTab === "info" ? "text-orange-500" : "text-gray-400"}`} />
                <span>Thông tin cá nhân</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("bank")}
                className={`flex items-center gap-3 rounded-2xl p-3.5 text-left text-sm font-bold transition ${
                  activeTab === "bank"
                    ? "bg-orange-50/80 text-orange-600"
                    : "text-gray-500 hover:bg-gray-50 hover:text-orange-500"
                }`}
              >
                <Landmark className={`h-5 w-5 ${activeTab === "bank" ? "text-orange-500" : "text-gray-400"}`} />
                <span>Thông tin ngân hàng</span>
              </button>
            </div>
          </aside>

          <main className="flex min-w-0 flex-1 flex-col gap-6">
            {activeTab === "info" ? (
              <section className="rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 border-b border-gray-100 pb-5">
                  <p className="text-sm font-semibold text-orange-500">Hồ sơ nhà hàng</p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-900">
                    Thông tin cá nhân
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Cập nhật thông tin tài khoản của bạn.
                  </p>
                </div>
                <InfoAccount UserId={String(UserId)} />
              </section>
            ) : (
              <section className="rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4 border-b border-gray-100 pb-5">
                  <div>
                    <p className="text-sm font-semibold text-orange-500">Thanh toán nhà hàng</p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-900">
                      Thông tin ngân hàng
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Quản lý các tài khoản ngân hàng dùng để nhận thanh toán.
                    </p>
                  </div>
                  <div className="hidden rounded-2xl bg-orange-50 p-3 sm:block">
                    <Landmark className="h-6 w-6 text-orange-500" />
                  </div>
                </div>
                <VietQRCode UserId={String(UserId)} />
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
