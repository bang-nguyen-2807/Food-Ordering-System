"use client"
import InfoRestaurant from "@/components/restaurant/infoRestaurant/InfoRestaurantMain";
import {store} from "@/store/store"
import { Provider } from "react-redux";
export default function InfoRestaurantPage(){
    return(
        <Provider store={store}>
            <InfoRestaurant/>
        </Provider>
    )
}