export const initialStore1=()=>{
  return{
    fname:"Francisco",
    lName:"Padrino",
    baseUrl:"",
    contactInfo:{"name":"","phone":"","email":"","address":""},
    contacts:[],
  }
}

export default function storeReducer1(store, action = {}) {
  switch(action.type){
    case "view_list":
      return{...store,contacts:action.payload};
    case "Save_list":
      return{...store,contactInfo:action.payload};
  }
}
