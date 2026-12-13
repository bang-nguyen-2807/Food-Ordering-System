export const SOCKET_EVENTS ={ // tên event ở đây phải giống hoàn toàn bên event.ts backend
    // USER
    CREATE_ORDER : "order:create", // khi người dùng tạo đơn hàng mới
    CREATE_ORDER_SUCCESS : "order:create-success", // khi người dùng tạo đơn hàng mới thành công
    CREATE_ORDER_JOIN : "order:create-join", // khi người dùng muốn tham gia room của đơn hàng để nhận thông báo trạng thái đơn hàng

    USER_CONVERSATION : "user:conversation", // khi người dùng muốn tham gia room chat với shipper
    USER_CONVERSATION_SUCCESS : "user:conversation-success", // khi người dùng muốn tham gia room chat với shipper thành công
    USER_CONVERSATION_JOIN : "user:conversation-join", // khi người dùng muốn tham gia room chat với shipper
    // MERCHANT
    ORDER_STATUS_UPDATE : "order:status-update", // khi trạng thái đơn hàng thay đổi
    ORDER_STATUS_UPDATE_SUCCESS : "order:status-update-success", // khi trạng thái đơn hàng thay đổi XONG
    ORDER_STATUS_UPDATE_JOIN : "order:status-update-join", // khi người dùng muốn tham gia room của đơn hàng để nhận thông báo trạng thái đơn hàng

    ORDER_STATUS_UPDATE_FINDING_DRIVER : "order:status-update-finding-driver", // khi trạng thái đơn hàng đang tìm tài xế
    ORDER_STATUS_UPDATE_DRIVER_SUCCESS : "order:status-update-driver-success", // khi trạng thái đơn hàng đã tìm được tài xế
    ORDER_STATUS_UPDATE_DRIVER_JOIN : "order:status-update-driver-join", // khi người dùng muốn tham gia room của đơn hàng để nhận thông báo trạng thái đơn hàng
    // SHIPPER
    ORDER_DELIVERY_STATUS_UPDATE : "order:delivery-status-update", // khi trạng thái giao hàng thay đổi
    ORDER_DELIVERY_STATUS_UPDATE_SUCCESS : "order:delivery-status-update-success", // khi trạng thái giao hàng thay đổi XONG
    ORDER_DELIVERY_STATUS_UPDATE_JOIN : "order:delivery-status-update-join", // khi người dùng muốn tham gia room của đơn hàng để nhận thông báo trạng thái giao hàng

    SHIPPER_CONVERSATION : "shipper:conversation", // khi shipper muốn tham gia room chat với khách hàng
    SHIPPER_CONVERSATION_SUCCESS : "shipper:conversation-success", // khi shipper muốn tham gia room chat với khách hàng thành công
    SHIPPER_CONVERSATION_JOIN : "shipper:conversation-join", // khi shipper muốn tham gia room chat với khách hàng
    // ADMIN

    // handling socket error
    SOCKET_ERROR: "socket:error",
} as const;