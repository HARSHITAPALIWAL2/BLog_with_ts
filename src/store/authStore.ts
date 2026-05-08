import {create} from "zustand";
import { type IUser } from "../types";

interface AuthState{
    user:IUser|null,
    token:string|null,
    login:(user:IUser,token:string)=>void,
    logout:()=>void
}
export const useAuthStore = create<AuthState>((set)=>({
    user:null,
    token:null,
    login:(user:IUser,token:string)=>{
        set({user,token})
    },
    logout:()=>{
        set({user:null,token:null})
    }
}))