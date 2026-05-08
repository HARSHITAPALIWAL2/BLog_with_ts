export interface IUser{
    _id:string,
    name:string,
    email:string,
    password:string,
    role:'user'|'admin'
    avatar?:string
}

export interface IPost{
    _id:string,
    title:string,
    content:string, 
    author:IUser,
    tags:string[],
    status:'draft'|'published',
    createdAt:string
}
export interface IComment{
    content:string,
    author:IUser,
    post:IPost,
    createdAt:string
    _id:string,

}
export interface ApiResponse<T>{
    success:boolean,
    data:T,
    message?:string
}
export interface Blog {
  id?: string | number
  title?: string
  summary?: string
  tags?: string[]
  content?: string
  authorName?: string 
  createdAt?: string
   // ye field types/index.ts mein hai hi nahi!
}