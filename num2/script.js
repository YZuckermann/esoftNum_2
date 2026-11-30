function DeeCopy(obj){

    const jurnal = new WeakMap()

    return visitJunral(obj, jurnal)
}


function visitJunral(obj, jurnal){

    if (obj === null || typeof obj !== "object" || typeof obj === "function"){
        return obj;
    }

    if (jurnal.has(obj)){
        return jurnal.get(obj)
    }


    if (obj instanceof Date){
        const clone = new Date(obj.getTime());
        jurnal.set(obj, clone)
        return clone
    }

    if (obj instanceof Map){
        const clone = new Map()
        jurnal.set(obj, clone)
        for (const [key, value] of obj){
            clone.set(visitJunral(key, jurnal), visitJunral(value, jurnal))
        }
        return clone
    }

    if (obj instanceof Set){
        const clone = new Set()
        jurnal.set(obj, clone)
        for (const value of obj){
            clone.add(visitJunral(value, jurnal))
        }
        return clone
    }


    let clone = {};

    if (Array.isArray(obj)){
        clone = []
    }
    else{
        const prototipi = Object.getPrototypeOf(obj)
        clone = Object.create(prototipi)
    }

    jurnal.set(obj, clone)


    for (const key in obj){
       if (typeof obj[key] === "object" && obj[key] !== null){
        clone[key] = visitJunral(obj[key], jurnal)
       }
       else{
        clone[key] = obj[key]
       }
    }

    const symbol = Object.getOwnPropertySymbols(obj)
    for (const s of symbol){
        if (typeof obj[s] === "object" && obj[s] !== null){
            clone[s] = visitJunral(obj[s], jurnal)
        }
        else{
            clone[s] = obj[s]
        }
    }

    return clone 

}

// const original_no_filtro = {
//     name: "Вася Пупкин",
//     age: 34,
//     hobbies: ["Валяться на диване", "Листать рилсики"],
//     pet: {cat: "Чешипуз Великий"}
    
// }

// const copy = DeeCopy(original_no_filtro)

// copy.name = "Петя Шлюпкин"
// copy.age = 35 
// copy.hobbies.push("Жёска воркать")
// copy.pet.cat = "Василий Флентифлюшка"

// console.log(original_no_filtro.name)
// console.log(original_no_filtro.age)
// console.log(original_no_filtro.hobbies)
// console.log(original_no_filtro.pet.cat)


// const obj2 ={
//     pet: {
//         cat: "Чешипузий",
//         hobbies: ["бегит", "ожумання"]
//     }
// }
// const copy2 = DeeCopy(obj2)
// copy2.pet.cat = "Лаврентий"
// copy2.pet.hobbies.push("Деградация")
// console.log(obj2.pet.cat)
// console.log(obj2.pet.hobbies)

// const obj3 = {
//     a: 0
// }

// obj3.self = obj3
// console.log(DeeCopy(obj3))

// const obj4 = {
//     date: new Date("2004-11-11")
// }
// const cope4 = DeeCopy(obj4)
// cope4.date.setFullYear(2004)
// console.log(obj4.date.getFullYear())
// console.log(cope4.date.getFullYear())

// class Pet{
//     constructor(name){
//         this.name = name
//     }
//     say(){
//         return `${this.name} миииияяуу`
//     }
// }

// const copy5 = Symbol("secret")
// const obj6 = { pet: new Pet("Чешипуз") };
// const copy6 = DeeCopy(obj6);
// console.log(copy6.pet.say());
// console.log(Object.getPrototypeOf(copy6.pet) === Object.getPrototypeOf(obj6.pet)); 


// const sym = Symbol("secret");
// const obj7 = { [sym]: 42, name: "Вася" };
// const copy7 = DeeCopy(obj7);
// console.log(copy7[sym]); 

// const obj8 = { fn: function() { return "yo"; } };
// const copy8 = DeeCopy(obj8);
// console.log(copy8.fn());        
// console.log(copy8.fn === obj8.fn);