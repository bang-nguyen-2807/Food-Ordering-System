"use client"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "@/store/store"
import { getAddressUserPlaceOrder, getLocationShipperDeliveries, getStatusDeliveries } from "@/features/users/deliveries/deliveriesSlice"
import { createConversation, getConversationMessenger , requestMessenger } from "@/features/users/conversation/conversationSlice"
import { useEffect, useRef, useState } from "react"
import LoadingSpinner from "@/components/spinner/loading";
import ErrorSpinner from "@/components/spinner/error";
import { GeocodeAddress } from "@/components/map/geocodingUser"
import dynamic from "next/dynamic";
import Link from "next/link";
import { getSocket } from "@/lib/socket";
const MapLeaflet = dynamic(
    () => import("@/components/map/mapLeaflet"),
    {
        ssr: false,
    }
);
import { Check, Phone, MessageSquare, Truck, Star, ArrowLeft, Send, X} from "lucide-react";
import { addReviewItems } from "@/features/users/desOrderItems/desOrderItemsSlice"
import { SOCKET_EVENTS } from "@/lib/socketEvent"

export default function DeliveriesCPN({ OrderId }: { OrderId: string }) {
    const orderId = OrderId
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.login)
    const { dataShipperAndOrder, AddressUsersPlaceOrder, statusDeliveries, loading, err } = useSelector((state: RootState) => state.deliveries)
    const {ConversationMessenger} = useSelector((state : RootState) => state.conversationShipperWithUser)
    const UserId = String(user?.UserId || "")
    const ShipperId = String(dataShipperAndOrder[0]?.ShipperId || "")
    const [userLocation, setUserLocation] = useState<{ latUser: number; lngUser: number } | null>(null);
    // state review order items
    const {loading: loadingReview , err : errReview} = useSelector((state : RootState) => state.desOrderItems)
    const [modalForReview, setModalForReview] = useState<{menuItemId : number ; foodName : string} | null>(null);// state open review modal have MenuItemsId and foodName value
    const [modalConversation, setModalConversation] = useState<boolean>(false); // state open modal conversation between shipper and user
    const [messageInput, setMessageInput] = useState<string>("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [comment, setComment] = useState<string>("");
    const [starReview, setStarReview] = useState<number>(5);
    // state conversation
    const [conversationId , setConversationId] = useState<string>("")
    const description = ConversationMessenger?.[ConversationMessenger.length - 1]?.Description; // lấy tin nhắn cuối cùng trong cuộc trò chuyện
    const status = ConversationMessenger?.[ConversationMessenger.length - 1]?.StatusMessenger; 
    useEffect(() => { // tự đọng kéo khung chat xuống 
        if (modalConversation) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [ConversationMessenger, modalConversation]);
    // get data detail info order 
    useEffect(() => {
        dispatch(getLocationShipperDeliveries({ UserId: UserId, OrderId: String(orderId) })) // chi tiết đơn hàng
        dispatch(getAddressUserPlaceOrder({ UserId: UserId, OrderId: String(orderId) })) // địa chỉ người đặt hàng
        dispatch(getStatusDeliveries({ UserId: UserId, OrderId: String(orderId) })) // trạng thái đơn hàng
    }, [UserId, orderId])
    // get conversation messenger between shipper and user
    useEffect(()=>{
        dispatch(getConversationMessenger({UserId : UserId , ShipperId : ShipperId , OrderId : String(orderId)}))
    }, [dispatch, UserId, ShipperId, orderId])
    //socket io realtime conversation between shipper and user
    useEffect(()=>{
        const socket = getSocket();
        if(!socket || !UserId || !ShipperId || !conversationId) return;
        const joinConversationRoom = ()=>{
            socket.emit(SOCKET_EVENTS.SHIPPER_CONVERSATION_JOIN , {ConversationId : String(conversationId) , ShipperUserId : String(UserId) , Descriptions : description , Status : status})
        }
        const handleShipperConversation = (payload : {ConversationId : string | number , ShipperUserId : string , Descriptions : string , Status : string , updatedAt : string})=>{
            if(String(payload.ConversationId) !== String(conversationId)) return; // tránh xử lí event của cuộc trò chuyện khác
            dispatch(getConversationMessenger({UserId : UserId , ShipperId : ShipperId , OrderId : String(orderId)})) // socket báo thay đổi , gọi api để lấy tin nhắn mới nhất
        }
        socket.on(SOCKET_EVENTS.SHIPPER_CONVERSATION , handleShipperConversation)
        socket.on("connect" , joinConversationRoom)
        if(socket.connected) { // nếu socket đã kết nối thì join room ngay
            joinConversationRoom();
        }else{
            socket.connect(); // nếu socket chưa kết nối thì connect và join room
        }
        return ()=>{
            socket.emit(SOCKET_EVENTS.SHIPPER_CONVERSATION_SUCCESS , {ConversationId : String(conversationId) , ShipperUserId : String(UserId) , Descriptions : description , Status : status}) // leave room conversationId
            socket.off(SOCKET_EVENTS.SHIPPER_CONVERSATION , handleShipperConversation) // remove event listener
            socket.off("connect" , joinConversationRoom) // remove event listener
        }

    })
    // socket io realtime update status deliveries
    useEffect(()=>{
        const socket = getSocket();
        if(!socket || !UserId || !orderId) return;
        const joinOrderRoom = ()=>{ // join room orderId
            socket.emit(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE_JOIN , {orderId : String(orderId)})
        }
        const handleDeliveryStatusUpdate = (payload : {orderId : number | string , userId : string , updateAt : string})=>{
            //tránh xử lí event của đơn hàng khác
            if(String(payload.orderId) !== String(orderId)) return;
            // socket báo thay đổi , gọi api để lấy trạng thái mới nhất
            dispatch(getStatusDeliveries({ UserId: UserId, OrderId: String(orderId) }))
        }
        socket.on(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE , handleDeliveryStatusUpdate)
        socket.on("connect" , joinOrderRoom)
        if(socket.connected) { // nếu socket đã kết nối thì join room ngay
            joinOrderRoom();
        }else{
            socket.connect(); // nếu socket chưa kết nối thì connect và join room
        }
        return ()=>{
            socket.emit(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE_SUCCESS , {orderId : String(orderId)}) // leave room orderId
            socket.off(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE , handleDeliveryStatusUpdate) // remove event listener
            socket.off("connect" , joinOrderRoom) // remove event listener
        }
    },[UserId , orderId , dispatch])
    // lấy lat lng của người đặt hàng
    useEffect(() => {
        if (AddressUsersPlaceOrder.length > 0 && AddressUsersPlaceOrder[0]?.AddressUsersPlaceOrder) {
            const rawAddress = AddressUsersPlaceOrder[0]?.AddressUsersPlaceOrder;
            const addressToSearch = rawAddress.toLowerCase().includes('việt nam') || rawAddress.toLowerCase().includes('vietnam')
                ? rawAddress
                : `${rawAddress}, Việt Nam`;
            GeocodeAddress(addressToSearch).then((location) => {
                console.log("location user", location);
                if (location) {
                    setUserLocation({ latUser: location.lat, lngUser: location.lng }); // location trả data về lat , lng
                } else {
                    console.warn("[Geocode] Không tìm thấy tọa độ. Kiểm tra lại địa chỉ trong DB:", rawAddress);
                }
            })
        }
    }, [AddressUsersPlaceOrder])
    const currentStatus = statusDeliveries[0]?.DeliveryStatus || "ARRIVED_AT_BUYER"; // trạng thái đơn hàng mặc định là đã giao hàng
    // hanlde review order items when i click "đánh giá" 
    async function handleSubmitReview(MenuItemId : string, TextReview : string , StarReview : number , ImageUrl : string){
        if(modalForReview === null) return;
        try{
            await dispatch(addReviewItems({
                UserId: UserId,
                OrderId: String(orderId),
                MenuItemId: MenuItemId,
                TextReview: TextReview,
                StarReview : StarReview,
                ImageUrl : ImageUrl
            }))
            setModalForReview(null);
            alert("Đánh giá thành công!");
            setComment("");
        }catch(err){
            console.log(err);
        }
    }
    async function handleCreateConversation(Status : string){ // create conversation 
        try{
            const res : any = await dispatch(createConversation({OrderId : String(orderId) , UserId : UserId , ShipperId : ShipperId , Status : Status})).unwrap()
            const dataConversation = res?.[0]?.ConversationId;      
            if(dataConversation){
                setConversationId(String(dataConversation))
            }
            if (Status === "online") {
                setModalConversation(true);
                await dispatch(getConversationMessenger({ OrderId: String(orderId), UserId, ShipperId }));
            } else {
                setModalConversation(false);
            }
        }catch(err){
            console.log(err);
        }
    }
    async function handleRequestMessenger(ConversationId : string , Descriptions : string , Status : string , SenderType : string){ // gửi tin nhắn
        try{
            await dispatch(requestMessenger({ConversationId : ConversationId , Descriptions : Descriptions , Status : Status , SenderType : SenderType}))
        }catch(err){
            console.log(err);
        }
    }

    if (loading) {
        return <LoadingSpinner />
    }
    if (err) {
        return <ErrorSpinner message={err} />
    }
    return (
        <div className="min-h-screen bg-slate-50/60 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Nút Quay lại trang chủ */}
                <div className="flex items-center justify-between">
                    <Link 
                        href="/users/home" 
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white hover:bg-orange-50/80 border border-gray-200/80 text-gray-700 hover:text-orange-600 text-xs font-semibold shadow-xs hover:shadow-sm hover:border-orange-200 transition-all duration-200 group active:scale-[0.98]"
                    >
                        <ArrowLeft className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-all duration-200 group-hover:-translate-x-0.5" />
                        <span>Quay lại trang chủ</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Cột bên trái: Bản đồ & Trạng thái đơn hàng */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Thẻ chứa bản đồ Leaflet */}
                    <div className="relative w-full h-[380px] lg:h-[440px] rounded-3xl overflow-hidden bg-white shadow-sm border border-gray-100">
                        <MapLeaflet
                            latShip={Number(userLocation?.latUser)}
                            lngShip={Number(userLocation?.lngUser)}
                            latRes={Number(dataShipperAndOrder[0]?.LatShip)}
                            lngRes={Number(dataShipperAndOrder[0]?.LngShip)}
                            zoom={15}
                            width="100%"
                            height="100%"
                        />

                        {/* Overlay thẻ trạng thái tài xế đè lên bản đồ */}
                        <div className="absolute bottom-4 left-4 z-[1000] bg-white/95 backdrop-blur-md p-3 px-4 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3 max-w-xs">
                            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                <Truck className="w-5 h-5 text-orange-500" />
                            </div>
                            <div>
                                <p className="font-bold text-xs text-gray-900">Tài xế đang giao hàng</p>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                    {AddressUsersPlaceOrder[0]?.AddressUsersPlaceOrder
                                        ? `Đang ở ${AddressUsersPlaceOrder[0]?.AddressUsersPlaceOrder}`
                                        : "Đang trên đường di chuyển"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Thẻ Trạng thái đơn hàng */}
                    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-lg font-bold text-gray-900">Trạng thái đơn hàng</h2>
                            <span className="bg-orange-50 text-orange-500 font-semibold text-xs px-4 py-2 rounded-full border border-orange-100">
                                Giao dự kiến: 12:15 (15 phút nữa)
                            </span>
                        </div>

                        {/* Hàng Icon & Gạch nối */}
                        <div className="flex items-center px-2 relative">
                            {/* 1. ĐƠN ĐÃ NHẬN */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                ['ACCEPTED', 'ARRIVED_AT_STORE', 'PICKED_UP', 'ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                                <Check className="w-5 h-5 stroke-[3]" />
                            </div>

                            {/* Gạch nối 1 -> 2 */}
                            <div className={`flex-1 h-1 mx-2 rounded-full ${
                                ['ARRIVED_AT_STORE', 'PICKED_UP', 'ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500'
                                    : 'bg-gray-200'
                            }`} />

                            {/* 2. ĐANG CHUẨN BỊ */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                ['ARRIVED_AT_STORE', 'PICKED_UP', 'ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                                <Check className="w-5 h-5 stroke-[3]" />
                            </div>

                            {/* Gạch nối 2 -> 3 */}
                            <div className={`flex-1 h-1 mx-2 rounded-full ${
                                ['PICKED_UP', 'ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500'
                                    : 'bg-gray-200'
                            }`} />

                            {/* 3. ĐÃ LẤY HÀNG */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                ['PICKED_UP', 'ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                                <Check className="w-5 h-5 stroke-[3]" />
                            </div>

                            {/* Gạch nối 3 -> 4 */}
                            <div className={`flex-1 h-1 mx-2 rounded-full ${
                                ['ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? 'bg-orange-500'
                                    : 'bg-gray-200'
                            }`} />

                            {/* 4. ĐANG GIAO HÀNG */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                ['ARRIVED_AT_BUYER', 'DELIVERED'].includes(currentStatus)
                                    ? currentStatus === 'ARRIVED_AT_BUYER'
                                        ? 'bg-orange-500 text-white ring-4 ring-orange-100 shadow-md shadow-orange-200'
                                        : 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                                <Truck className="w-5 h-5" />
                            </div>

                            {/* Gạch nối 4 -> 5 */}
                            <div className={`flex-1 h-1 mx-2 rounded-full ${
                                currentStatus === 'DELIVERED'
                                    ? 'bg-orange-500'
                                    : 'bg-gray-200'
                            }`} />

                            {/* 5. ĐÃ NHẬN HÀNG */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                currentStatus === 'DELIVERED'
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                                <Check className="w-5 h-5 stroke-[3]" />
                            </div>
                        </div>

                        {/* Hàng Chữ bên dưới */}
                        <div className="flex justify-between text-center mt-4">
                            <div className="w-20">
                                <p className="font-bold text-xs text-gray-900">Đơn đã nhận</p>
                                <p className="text-[11px] text-gray-400 mt-1">11:45 AM</p>
                            </div>

                            <div className="w-20">
                                <p className="font-bold text-xs text-gray-900">Đang chuẩn bị</p>
                                <p className="text-[11px] text-gray-400 mt-1">11:52 AM</p>
                            </div>

                            <div className="w-20">
                                <p className="font-bold text-xs text-gray-900">Đã lấy hàng</p>
                                <p className="text-[11px] text-gray-400 mt-1">12:00 PM</p>
                            </div>

                            <div className="w-24">
                                <p className={`font-bold text-xs ${currentStatus === 'ARRIVED_AT_BUYER' ? 'text-orange-500' : 'text-gray-900'}`}>
                                    Đang giao hàng
                                </p>
                                <p className={`text-[11px] mt-1 ${currentStatus === 'ARRIVED_AT_BUYER' ? 'text-orange-500 font-medium' : 'text-gray-400'}`}>
                                    Đang di chuyển
                                </p>
                            </div>

                            <div className="w-24">
                                <p className={`font-bold text-xs ${currentStatus === 'DELIVERED' ? 'text-gray-900' : 'text-gray-400'}`}>
                                    Đã nhận hàng
                                </p>
                                <p className="text-[11px] text-gray-400 mt-1">--:--</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cột bên phải: Tài xế của bạn & Chi tiết đơn hàng */}
                <div className="lg:col-span-5 space-y-6">
                    {dataShipperAndOrder.map((item, index) => {
                        const itemsSubtotal = Array.isArray(item.Items)
                            ? item.Items.reduce((acc, i) => acc + (i.UnitPrice * i.Quantity), 0)
                            : 0;

                        return (
                            <div key={index} className="space-y-6">
                                {/* Thẻ thông tin Tài xế */}
                                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                                    <h3 className="text-base font-bold text-gray-900 mb-4">Tài xế của bạn</h3>
                                    
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                                            <img 
                                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                                                alt="Avatar tài xế" 
                                                className="w-full h-full object-cover" 
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-gray-900 text-sm truncate">{item.NameShipper || "Nguyễn Văn Hùng"}</h4>
                                            <p className="text-xs text-gray-500 mt-1">SĐT: {item.NumberPhoneShipper}</p>
                                        </div>
                                    </div>

                                    {/* Nút bấm liên hệ tài xế */}
                                    <div className="flex items-center gap-3 mt-5">
                                        <a 
                                            href={`tel:${item.NumberPhoneShipper}`}
                                            className="flex-1 bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-gray-800 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                                        >
                                            <Phone className="w-4 h-4 text-gray-700" />
                                            Gọi điện
                                        </a>
                                        <button 
                                            onClick={()=>{handleCreateConversation("online");}}
                                            type="button"
                                            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-sm shadow-orange-200"
                                        >
                                            <MessageSquare className="w-4 h-4 text-white"  />
                                            Nhắn tin
                                        </button>
                                    </div>
                                </div>

                                {/* Thẻ Chi tiết đơn hàng */}
                                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                                    <div className="mb-4">
                                        <h3 className="text-base font-bold text-gray-900">Chi tiết đơn hàng</h3>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Mã đơn: #FG-{item.CodeOrder} • Đặt lúc {item.TimeCreateOrder ? new Date(item.TimeCreateOrder).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "11:45"}
                                        </p>
                                    </div>

                                    <div className="border-t border-gray-100 my-4" />

                                    {/* Danh sách các món ăn trong đơn */}
                                    <div className="space-y-4">
                                        {Array.isArray(item.Items) && item.Items.map((i, ind) => (
                                            <div key={ind} className="flex items-center justify-between text-xs">
                                                <div className="space-y-0.5">
                                                    <p className="font-bold text-gray-900 text-sm">{i.FoodName}</p>
                                                    <p className="text-gray-400">Đơn giá: {i.UnitPrice.toLocaleString()}đ</p>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <span className="text-gray-500 font-semibold">x {i.Quantity}</span>
                                                    <span className="font-bold text-gray-900 text-sm">{(i.UnitPrice * i.Quantity).toLocaleString()}đ</span>
                                                    <button
                                                        onClick={()=> setModalForReview({menuItemId : i.MenuItemId , foodName : i.FoodName})}
                                                        className="px-2.5 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-600 font-semibold text-xs flex items-center gap-1 transition"
                                                    >
                                                        <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500"/><span>Đánh giá</span>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-gray-100 my-4" />

                                    {/* Bảng tính tổng số tiền */}
                                    <div className="space-y-2 text-xs">
                                        <div className="flex justify-between text-gray-500">
                                            <span>Tạm tính (Subtotal)</span>
                                            <span className="font-semibold text-gray-900">{itemsSubtotal.toLocaleString()}đ</span>
                                        </div>
                                        <div className="flex justify-between text-gray-500">
                                            <span>Phí giao hàng (Delivery)</span>
                                            <span className="font-semibold text-gray-900">15.000đ</span>
                                        </div>
                                        <div className="flex justify-between text-gray-500">
                                            <span>Giảm giá (Discount)</span>
                                            <span className="font-semibold text-emerald-500">-20.000đ</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 my-4" />

                                    {/* Tổng thanh toán */}
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-gray-900 text-sm">Tổng thanh toán</span>
                                        <span className="font-bold text-xl text-orange-500">{item.TotalPrice.toLocaleString()}đ</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                </div>
            </div>
            {/* giao diện modal review items */}
            {modalForReview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-base font-bold text-gray-900">
                            Đánh giá món: <span className="text-orange-500">{modalForReview.foodName}</span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">Mã đơn hàng: #{orderId}</p>

                        {/* Chọn số sao (1 đến 5 sao) */}
                        <div className="flex items-center justify-center gap-2 my-5">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setStarReview(s)}
                                    className="p-1 hover:scale-110 transition cursor-pointer"
                                >
                                    <Star className={`w-7 h-7 ${s <= starReview ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                                </button>
                            ))}
                        </div>

                        {/* Nhập nội dung nhận xét */}
                        <textarea
                            rows={3}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Món ăn có vừa khẩu vị của bạn không? Hãy chia sẻ cảm nhận nhé..."
                            className="w-full p-3 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-orange-500"
                        />

                        {/* Nút hành động */}
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                onClick={() => setModalForReview(null)}
                                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer transition"
                            >
                                Đóng
                            </button>
                            <button
                                type="button"
                                disabled={loadingReview}
                                onClick={() => handleSubmitReview(String(modalForReview.menuItemId), comment, starReview, "")}
                                className="px-5 py-2 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20 disabled:opacity-50 cursor-pointer transition flex items-center gap-1.5"
                            >
                                {loadingReview ? "Đang gửi..." : "Gửi đánh giá"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Hộp thoại chat với tài xế góc phải màn hình */}
            {modalConversation && (
            <div className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
                <div className="bg-[#1a1a1a] text-white px-4 py-3 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-bold text-sm">Trò chuyện với tài xế</span>
                    </div>
                    <button
                        onClick={() => handleCreateConversation("offline")}
                        className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                        aria-label="Đóng"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
                <div className="flex flex-col h-80 bg-gray-50">
                    {/* Danh sách tin nhắn */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-2">
                        {ConversationMessenger.length === 0 ? (
                            <p className="text-center text-xs text-gray-400 mt-10">
                                Chưa có tin nhắn nào. Hãy nhắn cho tài xế!
                            </p>
                        ) : (
                            ConversationMessenger.map((msg) => {
                                return (
                                    <div
                                        key={msg.MessengerId}
                                        className={`flex flex-col ${msg.SenderType === "user" ? "items-end" : "items-start"}`}
                                    >
                                        <div
                                            className={`max-w-[75%] px-3 py-2 rounded-2xl text-xs ${
                                                msg.SenderType === "user"
                                                    ? "bg-orange-500 text-white rounded-br-sm"
                                                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
                                            }`}
                                        >
                                            {msg.Description}
                                        </div>
                                        {msg.CreateAt && (
                                            <span className="text-[10px] text-gray-400 mt-0.5 px-1">
                                                {new Date(msg.CreateAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </span>
                                        )}
                                    </div>
                                )
                            })
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Ô nhập tin nhắn */}
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            if (!messageInput.trim()) return;
                            await handleRequestMessenger(conversationId, messageInput.trim(), "sent", "user");
                            setMessageInput("");
                            await dispatch(getConversationMessenger({ OrderId: String(orderId), UserId, ShipperId }));
                        }}
                        className="p-2 bg-white border-t border-gray-200 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            placeholder="Nhập tin nhắn..."
                            className="flex-1 text-xs px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-orange-500"
                        />
                        <button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-xl transition-colors cursor-pointer"
                            aria-label="Gửi tin nhắn"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
            )}
        </div>
    );
}