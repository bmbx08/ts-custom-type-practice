// interface, type
// interface는 좀 제한적(객체 타입에만 적용 가능)

interface IStudent { //객체만 가능함
    name:string;
    age?:number;
    isStudent?:boolean;
} 
// 타입 선언 대부분은 type으로 할 수 있다. 그래서 interface를 왜 쓰냐?
// -> interface의 장점: 객체지향형프로그래밍에서 class사용할 때 interface에서 확장할 수 있다. 확장관계를 잘 볼 수 있다.
// 요즘 추세: 객체를 interface 많이 쓰고, 나머지는 type를 쓴다.(둘 중에 어떤걸 쓰는지 큰 상관은 없음)

type TStudent = {
    name:string,
    age?:number,
}

type NewType = number|string  //원시타입도 가능, 튜플타입
//객체가 아니어도 타입은 선언할 수 있다

type Tuple = [number,string,boolean]


let b:IStudent={name:"noona",age:34}
let c:IStudent = {name:"noona",age:23}

let d:TStudent={name:"asd",age:12}
let e:TStudent={name:"asdf"}