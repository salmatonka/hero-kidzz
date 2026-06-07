"use server"

import { collections, dbConnect } from "@/lib/dbConncet"
import { ObjectId } from "mongodb";

//all Products
export const getProducts = async () =>{
    const products = await dbConnect(collections.PRODUCTS).find().toArray();
    return products;
}

// SingleProduct
export const getSingleProduct = async (id) =>{
    // const id = {};
    if(id.length != 24){
        return {}
    }
    const query = { _id: new ObjectId(id)};
    const product = await dbConnect(collections.PRODUCTS).findOne(query);
    return product;
}


