import { LightningElement, api } from 'lwc';

export default class BikeDetail extends LightningElement {
    @api bike;

    handleBack() {
        this.dispatchEvent(new CustomEvent('back'));
    }
}