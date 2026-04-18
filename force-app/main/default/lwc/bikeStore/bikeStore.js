import { LightningElement } from 'lwc';

export default class BikeStore extends LightningElement {
    bikes = [
        {
            id: 1,
            name: 'Mountain Pro',
            category: 'Mountain',
            price: 1200,
            pictureUrl: 'https://via.placeholder.com/300',
            description: 'Perfect for off-road trails and rough terrain.'
        },
        {
            id: 2,
            name: 'City Ride',
            category: 'Urban',
            price: 800,
            pictureUrl: 'https://via.placeholder.com/300',
            description: 'Comfortable bike for city commuting.'
        },
        {
            id: 3,
            name: 'Speedster',
            category: 'Road',
            price: 1500,
            pictureUrl: 'https://via.placeholder.com/300',
            description: 'Lightweight bike for high-speed road cycling.'
        },
        {
            id: 4,
            name: 'Hybrid X',
            category: 'Hybrid',
            price: 1000,
            pictureUrl: 'https://via.placeholder.com/300',
            description: 'Best of both worlds: road and mountain.'
        }
    ];

    selectedBike = null;

    handleViewDetails(event) {
        const bikeId = event.detail;
        this.selectedBike = this.bikes.find(b => b.id === bikeId);
    }

    handleBack() {
        this.selectedBike = null;
    }
}