//1.
interface IUserInfo{
    id:number;
    name:string;
    email?:string;
}

type TUserInfo = {
    id:number,
    name:string,
    email?:string,
}

const user:IUserInfo={
  id: 1,
  name: "Alice",
};

const userWithEmail:TUserInfo={
  id: 2,
  name: "Bob",
  email: "bob@example.com",
};

//2.
type TUser = {
    id:number,
    name:string,
    address:{
        city:string,
        zipCode:number,
    },
}

const user2:TUser = {
  id: 1,
  name: "Alice",
  address: {
    city: "Seoul",
    zipCode: 12345,
  },
};

//3.
interface IUser{
    id:number,
    name:string,
    email?:string,
}

interface IAdmin extends IUser{
    role:string,
}

const normalUser:IUser = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
};

const adminUser:IAdmin = {
  id: 2,
  name: "Bob",
  role: "Administrator",
};

//4.
type TProduct = {
    id:number,
    name:string,
    price:number,
}

type TDiscountedProduct = TProduct & {discount:number}

const normalProduct:TProduct = {
  id: 1,
  name: "Laptop",
  price: 1000,
};

const discountedProduct:TDiscountedProduct = {
  id: 2,
  name: "Smartphone",
  price: 800,
  discount: 10,
};

//5.
interface IProduct{
    id:number,
    name:string,
    price:number,
}

interface IOrder{
    orderId:number,
    products: IProduct[],
    totalPrice:number,
}

const order:IOrder = {
  orderId: 101,
  products: [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mouse", price: 50 },
  ],
  totalPrice: 1050,
};

//6.
interface IBaseUser{
    id:number,
    name:string,
}

type TAdminUser = IBaseUser & {role:string}

type TGuestUser = IBaseUser & {visitCount:number}

const admin: TAdminUser = {
  id: 1,
  name: "Alice",
  role: "Administrator",
};

const guest: TGuestUser = {
  id: 2,
  name: "Bob",
  visitCount: 5,
};
