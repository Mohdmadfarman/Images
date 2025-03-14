import { createContext, useState } from "react";

export const Context = createContext();

export const Context_Provider = (props) => {
    const [store, setStore] = useState([]);
    const [price,setprice]=useState(0)
   

    const add=(i)=>{
       setStore((pre)=>[...pre,i])
    }
    const del = (i) => {
        
        const filter=store.filter((item)=>item.id!==i)
        
        setStore(filter);
    };

    const total_price = () => {
        let sum = 0;
        store.forEach((item) => {
            sum += Math.round(item.height/10);
        });
        setprice(sum)
        return sum;
    }
    
    return (
        <Context.Provider value={{ store, setStore,add,del,total_price,price }}>
            {props.children}
        </Context.Provider>
    );
};
