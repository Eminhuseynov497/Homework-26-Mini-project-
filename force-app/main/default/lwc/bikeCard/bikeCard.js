import { LightningElement, api } from 'lwc';

export default class BikeCard extends LightningElement {
    @api bike;

    handleClick() {
        const event = new CustomEvent('viewdetails', {
            detail: this.bike.id
        });
        this.dispatchEvent(event);
    }
}