import Buyable from '../domain/Buyable';
import Gadget from '../domain/Gadget';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        if(item instanceof Gadget) {
            this._items.push(item);
        } else {
            if(this._items.some(product => product.id === item.id)) { 
            } else {
               this._items.push(item); 
            }
        }        
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    getTotalPrice(): number {
        let itemPrice = 0;

        this._items.forEach((item) => {
            itemPrice += item.price;
        })

        return itemPrice;
    }

    getDiscountPrice(discount: number): number {
        let result = this.getTotalPrice();
        let discountOfTotalPrice = result * discount / 100;
        return result - discountOfTotalPrice;
    }

    removeProduct(id: number): void {     
        const indexItem = this._items.findIndex((item) => item.id === id);

        if(indexItem !== -1) {
            this._items.splice(indexItem, 1);
        }        
    }
}
