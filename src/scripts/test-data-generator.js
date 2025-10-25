// test-data-generator.js

class TestDataGenerator {
    constructor() {
        this.generateRandomCheckbox = document.getElementById('generateRandomData');
        this.recordCountInput = document.getElementById('recordCount');
        
        // Initialize event listeners
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Enable/disable record count input based on checkbox
        this.generateRandomCheckbox.addEventListener('change', (e) => {
            this.recordCountInput.disabled = !e.target.checked;
        });
    }

    // Generate random test data for a given input field
    generateRandomValue(element) {
        const type = element.type?.toLowerCase();
        const name = element.name?.toLowerCase() || '';
        const placeholder = element.placeholder?.toLowerCase() || '';
        const id = element.id?.toLowerCase() || '';
        
        // Determine field type based on input attributes
        let fieldType = type;
        const fieldInfo = name || placeholder || id;
        
        if (fieldInfo.includes('email')) fieldType = 'email';
        else if (fieldInfo.includes('phone')) fieldType = 'phone';
        else if (fieldInfo.includes('name')) fieldType = 'name';
        else if (fieldInfo.includes('date')) fieldType = 'date';
        
        switch (fieldType) {
            case 'email':
                return this.generateRandomEmail();
            case 'phone':
                return this.generateRandomPhone();
            case 'name':
                return this.generateRandomName();
            case 'date':
                return this.generateRandomDate();
            case 'number':
                return this.generateRandomNumber(
                    parseInt(element.min) || 0,
                    parseInt(element.max) || 100
                );
            default:
                return this.generateRandomText();
        }
    }

    generateRandomEmail() {
        const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
        const username = `test${Math.floor(Math.random() * 10000)}`;
        const domain = domains[Math.floor(Math.random() * domains.length)];
        return `${username}@${domain}`;
    }

    generateRandomPhone() {
        return `+1${Math.floor(Math.random() * 1000000000).toString().padStart(10, '0')}`;
    }

    generateRandomName() {
        const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emma', 'Alex', 'Maria'];
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller'];
        return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    }

    generateRandomDate() {
        const start = new Date(2020, 0, 1);
        const end = new Date(2025, 11, 31);
        const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
        return date.toISOString().split('T')[0];
    }

    generateRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    generateRandomText() {
        const words = ['test', 'sample', 'data', 'input', 'value', 'random', 'text'];
        const wordCount = Math.floor(Math.random() * 3) + 2;
        const selectedWords = Array.from({ length: wordCount }, () => 
            words[Math.floor(Math.random() * words.length)]
        );
        return selectedWords.join(' ');
    }
}

export default TestDataGenerator;