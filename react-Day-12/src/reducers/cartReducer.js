const initialCart = [];
function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_TO_CART":
            if (state.find(item => item.id === action.payload.id)) {
                return state.map(item => item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...state,{ ...action.payload,quantity: 1 }];


         case "REMOVE_FROM_CART":
            return state.filter(item => item.id !== action.payload.id);

         case "UPDATE_QUANTITY":
               return state.map(item => {
        if (item.id === action.payload.id) {
            const newQuantity = item.quantity + action.payload.change;

            if (newQuantity < 1) {
                return { ...item, quantity: 1 };
            } else {
                return { ...item, quantity: newQuantity };
            }
        } else {
            return item;
        }
               });

        default:
            return state;

       
        
        }
}
export { cartReducer, initialCart };