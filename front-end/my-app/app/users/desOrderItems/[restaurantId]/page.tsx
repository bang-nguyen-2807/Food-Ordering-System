"use client"
import DesOrderItems from "@/components/users/desOrderItems/desOrderItems";
import { store } from "@/store/store";
import { useParams } from "next/navigation"
import { Provider } from "react-redux";

export default function DesOrderItemsPage(){
    const params = useParams();
    const restaurantId = params.restaurantId as string;
    return(
        <>
            <Provider store={store}>
                <DesOrderItems restaurantId={restaurantId}/>
            </Provider>
        </>
    )
}