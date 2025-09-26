import type { ComponentType } from "react"


export interface IsendOtp{
  email:string
}

export interface ILogin{
    email:string,
    password:string
}
export interface IVerifyOtp{
    email:string,
    otp:string
}


export interface T {
  name: string
  email: string
  picture? :string
  password: string
  role: string
  isDeleted: boolean
  isActive: string
  isVerified: boolean
  auths: Auth[]
  _id: string
  createdAt: string
  updatedAt: string
}

export interface Auth {
  provider: string
  providerId: string
}
export interface IResponse<T> {
  statusCode: number
  success: boolean
  message: string
  data: T
}

export interface ISidebarItem {
  title?: string;
  items: {
    title: string;
    url: string;
    component ?: ComponentType;
  }[];
}

export type TRole= "SUPER_ADMIN"|"ADMIN"|"USER"
