import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { addAccountBank, deleteAccountBank, getInfoAccountBank, updateAccountBank} from "@/features/restaurant/infoUserInRestaurant/infoUserInRestaurantSlice"
import { useState } from "react";
import Modal from "@/components/modal/modal";
import { AlertTriangle, CreditCard, Landmark, Pencil, Plus, Trash2, UserRound } from "lucide-react";
const template = [
    {id : 'compact2' , pixel : '540x640', des : 'QR , Logo . thông tin chuyển khoản'},
	{id : 'compact' , pixel : '540x540', des : 'QR kèm logo VietQR, Napas, ngân hàng'},
	{id : 'qr_only' , pixel : '480x480', des : 'Trả về ảnh QR đơn giản, chỉ bao gồm QR'},
	{id : 'print' , pixel : '600x776', des : 'Bao gồm: Mã QR, các logo và đầy đủ thông tin chuyển khoản'},
	{id : 'loax' , pixel : '2583x3719', des : 'Mã QR, các logo, thông tin chuyển khoản, cho sản phẩm Loa thanh toán, Loa thông báo chuyển khoản'},
	{id : 'payos' , pixel : '490x490', des : 'Mã QR kèm logo VietQR và dải logo các ngân hàng hỗ trợ'},
    {id : 'vietqr_pro' , pixel : '540x540', des : 'Mã QR kèm logo VietQR PRO, Napas, ngân hàng'},
]
export default function VietQRCode({UserId} : {UserId : string}){
    const dispatch = useDispatch<AppDispatch>();
    const {infoAccountBank , bankInfo} = useSelector((state : RootState) => state.infoUserInRestaurant);
    const [modalAddAccountBank, setModalAddAccountBank] = useState<boolean>(false);// modal add account bank
    const [modalUpdateAccountBank, setModalUpdateAccountBank] = useState<boolean>(false);// modal update account bank
    // state add account bank
    const [addBankId , setAddBankId] = useState<string>("");
    const [addAccountName , setAddAccountName] = useState<string>("");
    const [addAccountNo , setAddAccountNo] = useState<string>("");
    const [addTemplate , setAddTemplate] = useState<string>("");
    // state update account bank
    const [InfoAccountBankInRestaurantId, setInfoAccountBankInRestaurantId] = useState<string>(""); // để lấy id của tài khoản ngân hàng hiện tại để update
    const [updateBankId , setUpdateBankId] = useState<string>("");
    const [updateAccountName , setUpdateAccountName] = useState<string>("");
    const [updateAccountNo , setUpdateAccountNo] = useState<string>("");
    const [updateTemplate , setUpdateTemplate] = useState<string>("");
    // state delete account bank
    const [modalDeleteAccountBank, setModalDeleteAccountBank] = useState<boolean>(false); // modal delete account bank
    const [InfoAccountBankInRestaurantIdToDelete, setInfoAccountBankInRestaurantIdToDelete] = useState<string>(""); // để lấy id của tài khoản ngân hàng hiện tại để delete

    // handle add account bank
    const handleAddAccountBank = async()=>{
        try{
            if(!UserId){
                alert("vui lòng đăng nhập");
            }
            if(!addBankId || !addAccountName || !addAccountNo){
                alert("vui lòng điền đầy đủ thông tin");
            }
            await dispatch(addAccountBank({
                UserId : UserId,
                BankId : addBankId,
                AccountName : addAccountName,
                AccountNo : addAccountNo,
                Template : addTemplate
            }))
            await dispatch(getInfoAccountBank(UserId));
            setAddBankId("");
            setAddAccountName("");
            setAddAccountNo("");
            setAddTemplate("");
            setModalAddAccountBank(false);
        }catch(error){
            console.error("Error adding account bank:", error);
        }
    }

    // handle open modal update account bank
    const handleOpenModalUpdateAccountBank = ()=>{
        const currentAccountBank = infoAccountBank[0];
        if(currentAccountBank){
            setUpdateBankId(currentAccountBank.BANK_ID);
            setUpdateAccountName(currentAccountBank.ACCOUNT_NAME);
            setUpdateAccountNo(currentAccountBank.ACCOUNT_NO);
            setUpdateTemplate(currentAccountBank.TEMPLATE);
        }
        setModalUpdateAccountBank(true);
    }
    // handle update account bank
    const handleUpdateAccountBank = async(InfoAccountBankInRestaurantId : string)=>{
        try{
            if(!UserId){
                alert("vui lòng đăng nhập");
                return;
            }
            await dispatch(updateAccountBank({
                UserId : UserId,
                InfoAccountBankInRestaurantId : InfoAccountBankInRestaurantId,
                BankId : updateBankId,
                AccountName : updateAccountName,
                AccountNo : updateAccountNo,
                Template : updateTemplate
            }))
            await dispatch(getInfoAccountBank(UserId));
            setUpdateBankId("");
            setUpdateAccountName("");
            setUpdateAccountNo("");
            setUpdateTemplate("");
            setModalUpdateAccountBank(false);
        }catch(error){
            console.error("Error updating account bank:", error);
            alert("Cập nhật tài khoản ngân hàng thất bại. Vui lòng thử lại.");
        }
    }
    // handle open modal delete account bank
    const handleOpenModalDeleteAccountBank = (InfoAccountBankInRestaurantId: string) => {
        setInfoAccountBankInRestaurantIdToDelete(InfoAccountBankInRestaurantId);
        setModalDeleteAccountBank(true);
    }
    // handle delete account bank
    const handleDeleteAccountBank = async (InfoAccountBankInRestaurantId: string) => {
        try {
            if (!UserId) {
                alert("vui lòng đăng nhập");
                return;
            }
            await dispatch(deleteAccountBank({
                UserId: UserId,
                InfoAccountBankInRestaurantId: InfoAccountBankInRestaurantId
            }));
            await dispatch(getInfoAccountBank(UserId));
            setModalDeleteAccountBank(false);
        } catch (error) {
            console.error("Error deleting account bank:", error);
            alert("Xóa tài khoản ngân hàng thất bại. Vui lòng thử lại.");
        }
    }
    return(
        <>
            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                            <Landmark className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold tracking-tight text-gray-900">Tài khoản nhận thanh toán</h2>
                            <p className="mt-1 text-sm text-gray-500">Quản lý tài khoản ngân hàng của nhà hàng.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={()=>setModalAddAccountBank(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:from-orange-600 hover:to-amber-600"
                    >
                        <Plus className="h-4 w-4" />
                        Thêm tài khoản
                    </button>
                </div>

                {infoAccountBank.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 px-6 py-10 text-center">
                        <CreditCard className="mx-auto h-9 w-9 text-gray-300" />
                        <p className="mt-3 text-sm font-semibold text-gray-700">Chưa có tài khoản ngân hàng</p>
                        <p className="mt-1 text-sm text-gray-500">Thêm tài khoản để nhà hàng có thể nhận thanh toán.</p>
                    </div>
                ) : (
                    <div className="grid gap-4 xl:grid-cols-2">
                        {infoAccountBank.map((accountBank) => (
                            <div key={accountBank.InfoAccountBankInRestaurantId} className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-orange-200 hover:shadow-md">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 transition group-hover:bg-orange-100">
                                            <CreditCard className="h-5 w-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-base font-bold text-gray-900">{accountBank.ACCOUNT_NAME}</p>
                                            <p className="mt-0.5 truncate text-xs font-medium text-gray-400">{accountBank.RestaurantName}</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-600">Đang sử dụng</span>
                                </div>
                                <div className="mt-5 grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Ngân hàng</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">{accountBank.BANK_ID}</p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Số tài khoản</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">{accountBank.ACCOUNT_NO}</p>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Mẫu VietQR</p>
                                        <p className="mt-1 text-sm font-medium text-gray-700">{accountBank.TEMPLATE}</p>
                                    </div>
                                </div>
                                <div className="mt-4 flex justify-end gap-2">
                                    <button
                                        type="button"
                                        onClick={()=>{handleOpenModalUpdateAccountBank() ; setInfoAccountBankInRestaurantId(accountBank.InfoAccountBankInRestaurantId)}}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2 text-sm font-semibold text-gray-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                                    >
                                        <Pencil className="h-4 w-4" />
                                        Sửa
                                    </button>
                                    <button
                                        type="button"
                                        onClick={()=>handleOpenModalDeleteAccountBank(accountBank.InfoAccountBankInRestaurantId)}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-100 px-3.5 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Xóa
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {/* Modal add account bank */}
            <Modal isOpen={modalAddAccountBank} onClose={()=>setModalAddAccountBank(false)} title="Thêm tài khoản ngân hàng" description="Nhập thông tin tài khoản dùng để nhận thanh toán" maxWidth="md">
                <div className="mt-2 flex flex-col gap-4">
                    <div>
                        <label htmlFor="bankId" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Ngân hàng</label>
                        <select id="bankId" value={addBankId} onChange={(e)=> setAddBankId(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                            {bankInfo.map((bank) => (
                                <option key={bank.code} value={bank.code}>
                                    {bank.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="accountName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Tên chủ tài khoản</label>
                        <div className="relative">
                            <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input type="text" id="accountName" value={addAccountName} onChange={(e)=>setAddAccountName(e.target.value)} placeholder="Nhập tên chủ tài khoản" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="accountNo" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Số tài khoản</label>
                        <div className="relative">
                            <CreditCard className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input type="text" id="accountNo" value={addAccountNo} onChange={(e)=>setAddAccountNo(e.target.value)} placeholder="Nhập số tài khoản" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="template" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Mẫu VietQR</label>
                        <select id="template" value={addTemplate} onChange={(e)=>setAddTemplate(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                            {template.map((temp) => (
                                <option key={temp.id} value={temp.id}>
                                    {temp.des} ({temp.pixel})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mt-2 flex justify-end gap-3 border-t border-gray-100 pt-4">
                        <button type="button" onClick={()=>setModalAddAccountBank(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50">Hủy</button>
                        <button type="button" onClick={handleAddAccountBank} className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:from-orange-600 hover:to-amber-600">Thêm tài khoản</button>
                    </div>
                </div>
            </Modal>
            {/* Modal update account bank */}
            <Modal
                isOpen={modalUpdateAccountBank}
                onClose={() => setModalUpdateAccountBank(false)}
                title="Cập nhật tài khoản ngân hàng"
                description="Chỉnh sửa thông tin tài khoản nhận thanh toán"
                maxWidth="md"
            >
                <div className="mt-2 flex flex-col gap-4">
                    <div>
                        <label htmlFor="updateBankId" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Ngân hàng</label>
                        <select id="updateBankId" value={updateBankId} onChange={(e)=>setUpdateBankId(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                            {bankInfo.map((bank) => (
                                <option key={bank.code} value={bank.code}>
                                    {bank.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="updateAccountName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Tên chủ tài khoản</label>
                        <div className="relative">
                            <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input type="text" id="updateAccountName" value={updateAccountName} onChange={(e)=>setUpdateAccountName(e.target.value)} placeholder="Nhập tên chủ tài khoản" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="updateAccountNo" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Số tài khoản</label>
                        <div className="relative">
                            <CreditCard className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input type="text" id="updateAccountNo" value={updateAccountNo} onChange={(e)=>setUpdateAccountNo(e.target.value)} placeholder="Nhập số tài khoản" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="updateTemplate" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700">Mẫu VietQR</label>
                        <select id="updateTemplate" value={updateTemplate} onChange={(e)=>setUpdateTemplate(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                            {template.map((temp) => (
                                <option key={temp.id} value={temp.id}>
                                    {temp.des} ({temp.pixel})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mt-2 flex justify-end gap-3 border-t border-gray-100 pt-4">
                        <button type="button" onClick={()=>setModalUpdateAccountBank(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50">Hủy</button>
                        <button type="button" onClick={()=>handleUpdateAccountBank(InfoAccountBankInRestaurantId)} className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:from-orange-600 hover:to-amber-600">Lưu thay đổi</button>
                    </div>
                </div>
            </Modal>
            {/* Modal delete account bank */}
            <Modal
                isOpen={modalDeleteAccountBank}
                onClose={() => setModalDeleteAccountBank(false)}
                title="Xóa tài khoản ngân hàng"
                description="Xác nhận thao tác trước khi tiếp tục"
                maxWidth="sm"
            >
                <div className="mt-2">
                    <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
                            <AlertTriangle className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-red-700">Bạn chắc chắn muốn xóa?</p>
                            <p className="mt-1 text-sm leading-5 text-red-600/80">
                                Tài khoản ngân hàng sẽ bị xóa khỏi danh sách nhận thanh toán. Hành động này không thể hoàn tác.
                            </p>
                        </div>
                    </div>
                    <div className="mt-5 flex justify-end gap-3 border-t border-gray-100 pt-4">
                        <button type="button" onClick={()=>setModalDeleteAccountBank(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50">Hủy</button>
                        <button type="button" onClick={()=>handleDeleteAccountBank(InfoAccountBankInRestaurantIdToDelete)} className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-500/20 transition hover:bg-red-600">
                            <Trash2 className="h-4 w-4" />
                            Xóa tài khoản
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    )
}