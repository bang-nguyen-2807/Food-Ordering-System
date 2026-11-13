import { RootState } from "@/store/store"
import { useSelector} from "react-redux"
type BankingPaymentProps = {
    onClose: () => void;
    onPaymentConfirmed: () => void;
};
export default function BankingPayment({onClose , onPaymentConfirmed} : BankingPaymentProps){
    const { InfoAccountBankOfRestaurant , totalPrice } = useSelector((state : RootState) => state.cartUser)
    const currentTotalPrice = totalPrice?.[0]?.TotalPrice ?? 0;
    const bankInfo = InfoAccountBankOfRestaurant?.[0];
    const totalMoney = Number(currentTotalPrice) + 15000;
    if (!bankInfo) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                <div className="bg-white p-6 rounded-lg">
                    <p>Nhà hàng chưa cập nhật thông tin ngân hàng.</p>
                    <button onClick={onClose}>Đóng</button>
                </div>
            </div>
        );
    }
    const qrUrl =
        `https://img.vietqr.io/image/` +
        `${bankInfo.BANK_ID}-${bankInfo.ACCOUNT_NO}-compact2.svg` +
        `?amount=${totalMoney}` +
        `&accountName=${encodeURIComponent(bankInfo.ACCOUNT_NAME)}`;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-lg bg-white p-6 text-center shadow-lg">
                <h2 className="mb-4 text-xl font-bold">
                    Thanh toán chuyển khoản
                </h2>

                <p className="mb-2">
                    Số tiền cần thanh toán:
                </p>

                <p className="mb-4 text-xl font-bold text-orange-600">
                    {totalMoney.toLocaleString("vi-VN")}đ
                </p>

                <img
                    src={qrUrl}
                    alt="Mã QR thanh toán"
                    className="mx-auto mb-4 h-64 w-64"
                />

                <p className="mb-4 text-sm text-gray-600">
                    Vui lòng quét mã QR và chuyển khoản đúng số tiền.
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 rounded bg-gray-300 py-2"
                    >
                        Hủy
                    </button>

                    <button
                        onClick={onPaymentConfirmed}
                        className="flex-1 rounded bg-green-600 py-2 text-white"
                    >
                        Tôi đã thanh toán
                    </button>
                </div>
            </div>
        </div>
    );
}