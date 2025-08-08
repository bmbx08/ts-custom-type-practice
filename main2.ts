//interface의 확장 관계 장점

interface IPerson{
    name: string;
    age: number;
    gender: string;
}

interface IForeigner extends IPerson{ //extends IPerson를 쓰면 IPerson의 속성들이 자동으로 추가된다.
    // name: string;
    // age: number;    
    // gender: string;
    nationality:string;
}

// type TForeigner = IPerson & {nationality:string,period:Date}; //interface로 정의한 IPerson를 type로 정의한 TForeigner를 확장하는데 쓸 수 있다.

// type TForeigner = IPerson | {nationality:string,period:Date}; 
// interface INewForeigner extends TForeigner // |(유니온)으로 연결한다면 다른 interface가 확장할 때 에러가 뜬다.

// let american:IForeigner={nationality:"american",name:"jacob",age:23,gender:"male"} //american은 nationality,name,age,gender 4가지 속성이 있어야지 type에러가 안 뜬다.


type TForeigner = IPerson | {nationality:string,period:Date}; 

let american:TForeigner={nationality:"american",period:new Date("")};
// let american:TForeigner={name:"Jacob",age:24,gender:"female"};

